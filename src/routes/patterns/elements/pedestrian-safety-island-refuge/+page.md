---
title: "Pedestrian Safety Island / Refuge"
description: "A raised island in the middle of the street where people can stop and wait, so they cross one direction of traffic at a time."
patternId: ELM-PSI-09
status: recommended
date: 2026-08-31
image: /patterns/elm-psi-09-pedestrian-safety-island-refuge.png
llms: "A raised island in the middle of the street where people can stop and wait, so they cross one direction of traffic at a time. At least 8 ft wide on new and rebuilt streets, 10 ft where a main bike route crosses, and 6 ft only on an existing street where 8 won't fit."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-psi-09'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A raised island in the middle of the street where people can stop and wait, so they cross one direction of traffic at a time.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Crossing a wide street in one go means judging traffic from both sides at once. An island splits that into two shorter, simpler crossings. That helps most for people who move slowly or find it hard to judge gaps in traffic.<Citation index={1} />

## Key considerations

### Size

| Part | Dimension |
| --- | --- |
| Width on new and rebuilt streets, roundabouts included | At least 8 ft, measured the way people walk across it |
| Width where a main bike route crosses | 10 ft |
| Width on an existing street where 8 ft won't fit | 6 ft |
| Path through the island | At least 5 ft clear, and as wide as the crosswalk where a shared-use path crosses<Citation index={2} /> |
| Length along the street | 40 ft is ideal<Citation index={3} /> |

- **Why 8 ft.** FHWA and NACTO both give 6 ft as the least, and NACTO prefers 8 to 10 ft.<Citation index={4} /><Citation index={3} /> At 6 ft, the two warning strips and the plain gap between them take up the whole island.<Citation index={5} />
- **Why 10 ft for bikes.** The number is the Commonway System's own. NACTO's bikeway guide also gives 10 ft where possible.<Citation index={6} />
- **A 6 ft island beats none.**
- **Where the space comes from.** The extra width comes from car lanes, never from the sidewalk or the bike lane.

### Shape

- **A level path through.** Cut the path through the island at street level, so nobody has to climb. On a median wider than 17 ft, ramps up and over work better.<Citation index={3} /> Where the crosswalk is raised, the Commonway System's default on slower two- and three-lane streets, the path runs at the crosswalk's height instead, so the whole walk stays level.
- **In line with the crosswalk.** The path goes straight across by default. [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> covers the few places a bent path is an option.
- **A nose past the crosswalk.** Carry the end of the island beyond the crosswalk, with curbs or posts, to shield people waiting.<Citation index={3} />
- **Warning strips at both edges.** Each is 24 in deep and as wide as the path, with at least 24 in of plain surface between them.<Citation index={2} /> See [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/).
- **Drained and swept.** Water can collect in a path between curbs, and long paths through an island gather debris.<Citation index={5} />

### Where it fits

- **Four or more lanes:** always, if the lanes stay. Taking lanes out comes first.
- **Two or three lanes:** where the street is wide, fast or busy.<Citation index={4} />
- **Roundabouts:** every leg of a [roundabout](/patterns/intersections/roundabout/) has one. With two or more lanes, the crossing is also raised and has a flashing beacon.

An island doesn't replace the other treatments a wide or fast street needs. Those are on the Midblock Crossing page.

### What the evidence shows

- In a study of about 1,000 sites in 14 cities, crossings with a raised median had about a third fewer crashes involving people walking than untreated ones (32%). All crashes were 26% lower.<Citation index={7} />
- An older study found 46% fewer when a marked crosswalk had a raised median than when it didn't, on roads with 3 to 8 lanes and at least 15,000 vehicles a day.<Citation index={8} />
- At crossings with [flashing beacons](/patterns/elements/rrfb/), more drivers yielded where there was an island.<Citation index={9} />
- An island alone doesn't make drivers yield. A 2001 study of five islands in Corvallis, Oregon, and Sacramento, California, found no clear change in yielding.<Citation index={10} />

## Related patterns

<div class="cw-links">

- [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> (what each crossing needs by speed, lanes and traffic)
- [Crosswalk](/patterns/elements/crosswalk/) <IdPill id="ELM-CRW-08" /> (the markings on either side)
- [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" /> (the strips at both edges)
- [Curb Ramp](/patterns/elements/curb-ramp/) <IdPill id="ELM-CRP-03" /> (where the island is too wide for a level path)
- [Median Island](/patterns/elements/median-island/) <IdPill id="ELM-MDI-45" /> (built to control turns or slow traffic, not for crossing)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, Section 11.5, "Pedestrian Refuge Islands."](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R302.2.1, "Medians and Pedestrian Refuge Islands," and Sections R205.3, R305.1.4 and R305.2.4, on detectable warnings at islands.](https://www.access-board.gov/prowag/complete.html)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pedestrian Safety Islands."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/pedestrian-safety-islands/)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072 (July 2018), "Pedestrian refuge island" (page 20).](https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01 (November 2026), Section 1510.11, "Raised Medians/Traffic Islands," and Section 1510.12, "Drainage."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Design Tools" for unsignalized intersections.](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/design-tools/)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Zegeer, C. et al., *Development of Crash Modification Factors for Uncontrolled Pedestrian Crossing Treatments*, NCHRP Research Report 841 (2017), as recorded in FHWA's CMF Clearinghouse, study 487.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=487) The report itself was not read.
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [Zegeer, C. et al., "Safety Effects of Marked Versus Unmarked Crosswalks at Uncontrolled Locations," FHWA-RD-01-075 (2002).](https://rosap.ntl.bts.gov/view/dot/15480/dot_15480_DS1.pdf) The crash factor of 0.54 and its comparison were read in [FHWA's CMF Clearinghouse, record 175](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=175), not in the report itself.
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Fitzpatrick, K. et al., "Will You Stop for Me?," Report No. TTI-CTS-0010, Texas A&M Transportation Institute (2016).](https://static.tti.tamu.edu/tti.tamu.edu/documents/TTI-CTS-0010.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Huang, H. and Cynecki, M., *The Effects of Traffic Calming Measures on Pedestrian and Motorist Behavior*, FHWA-RD-00-104 (2001).](https://www.fhwa.dot.gov/publications/research/safety/00104/00104.pdf)
