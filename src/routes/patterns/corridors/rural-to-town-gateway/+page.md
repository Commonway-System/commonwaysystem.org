---
title: "Rural-to-Town Gateway"
description: "The place where a fast rural road enters a town, with a slowing zone before it and changes to the road itself that tell drivers to slow down."
patternId: CDR-RTG-02
status: recommended
date: 2026-08-31
image: /patterns/cdr-rtg-02-rural-to-town-gateway.jpeg
llms: "The place where a fast rural road enters a town, with a slowing zone before it and changes to the road itself that tell drivers to slow down. At least one physical and one visual measure at the edge of town, slowing features that continue into town, and a slowing zone of about 425 to 920 ft before it."
---

<script>
  import viewerData from '$lib/data/street-configs/cdr-rtg-02'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The place where a fast rural road enters a town, with a slowing zone before it and changes to the road itself that tell drivers to slow down.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Drivers respond to the road they see.<Citation index={1} /> If a road looks the same on both sides of the town line, a lower speed limit sign does little by itself. Past that line there are people walking, driveways and cross streets.

A gateway changes the road at that point. The evidence is fair that gateways slow traffic, and mixed on whether they prevent crashes.

## Key considerations

### What a gateway needs

- **At least one physical measure,** such as a roundabout, a raised table, a narrower roadway or an island.
- **At least one visual measure,** such as trees, lighting, a change of surface or a town sign on its own structure.
- **Slowing features that continue into town.** Without them, speeds may climb back within 820 ft.<Citation index={2} />

Where two Collector or Arterial roads meet at the edge of town, a [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> comes first. Local streets keep their own rule: see [Default Local](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" />.

A gateway also needs a safe way past for people biking, and room for trucks, farm machines and fire engines.

### The slowing zone

The gateway sits at the town end of a slowing zone. The table gives the shortest total length, in feet: 2.5 seconds to notice and react, then comfortable braking.<Citation index={3} />

| Rural speed | Town at 20 mph | Town at 25 mph | Town at 30 mph | Town at 35 mph |
| --- | --- | --- | --- | --- |
| 45 mph | 555 | 515 | 475 | 425 |
| 50 mph | 640 | 605 | 570 | 520 |
| 55 mph | 720 | 690 | 650 | 610 |
| 60 mph | 825 | 795 | 750 | 715 |
| 65 mph | 920 | 895 | 840 | 810 |

The rural speed is the one that 85 of 100 drivers stay at or under, not the posted limit. These lengths come from braking math, not from crash studies. Make the zone longer only for hills or poor sight lines, because drivers who are asked to slow down too early don't.

A Reduced Speed Limit Ahead sign should go up where the limit drops by more than 10 mph.<Citation index={4} />

### Islands that shift drivers sideways

An island that makes drivers steer around it is one choice, not the standard. In Denmark, about a third of the crashes after gateways were built involved parts of the gateway itself, very often islands like these.<Citation index={5} /> They are used only with:

- a low, sloped curb; the Danish rule is about 2 in (5 cm) high, plus the slope<Citation index={5} />
- lighting and clear markings
- nothing rigid on the island
- a safe way past for people biking

No study tests these conditions.

A raised table is the better choice where traffic is already down to about 35 mph and the town street is 20 mph. Dutch guidance asks for humps or tables where a 60 km/h road (37 mph) becomes a 30 km/h street (19 mph),<Citation index={6} /> and the Commonway System rounds those figures. [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> covers the shapes.

### What the evidence shows

**Speed.** Results vary widely:

- In an American field study, roundabouts and painted bars across the lane got more drivers down to the speed limit by the end of the slowing zone, but average speed didn't fall significantly more than at places with neither.<Citation index={2} />
- In Iowa, a sign showing drivers their speed cut average speed by almost 8 mph after one month and about 6 mph after a year. At another town entrance, painted bars across the lane held a drop of about 1.5 mph.<Citation index={7} />
- In the English village of Latton, gateways, narrowings and a limit cut from 40 to 30 mph brought average speed in the village down 7 to 8 mph. Over half of drivers still went faster than 30.<Citation index={8} />

**Crashes.** The largest study compared 251 Danish gateways with what would have been expected without them.<Citation index={5} />

| Gateways | Crashes with injuries | People injured | Crashes with damage only |
| --- | --- | --- | --- |
| All 251 | No difference | 22% more | 34% more |
| Physical and visual (109) | 28% fewer | 15% fewer | 36% more |
| Physical only (102) | 43% more | 59% more | 68% more |
| Visual only (40) | 5% fewer | 47% more | 29% fewer |

Across all 251, serious injuries were 15% higher and deaths 47% lower, on very small numbers. The slides that report this don't say whether the 28% could be chance. An American study found no significant effect on crashes, but it had only 15 treated sites, which its authors call too few for a rigorous crash analysis.<Citation index={2} />

## Related patterns

<div class="cw-links">

- [Density Step-Down / Step-Up](/patterns/corridors/density-step-down-step-up/) <IdPill id="CDR-DSD-01" /> (how the street changes, in both directions)
- [Character Transect](/patterns/corridors/character-transect/) <IdPill id="CDR-CTR-03" /> (finding where along a road the changes belong)
- [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (first choice where bigger roads meet at the edge of town)
- [Rural Collector](/patterns/collectors/rural-collector/) <IdPill id="COL-FTM-02" /> (the road before the gateway)
- [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> (often the street after it)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Theeuwes, "Self-explaining roads: What does visual cognition tell us about designing safer roads?" *Cognitive Research: Principles and Implications* 6 (2021).](https://pmc.ncbi.nlm.nih.gov/articles/PMC8030273/) It builds on Theeuwes and Godthelp, "Self-explaining roads" (1995), which was not read.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Torbic et al., *Design Guidance for High-Speed to Low-Speed Transition Zones for Rural Highways*, NCHRP Report 737 (Transportation Research Board, 2012): speeds climbing back (PDF page 15), field studies of speed (page 52) and crashes (pages 54-57).](https://carmanah.com/wp-content/uploads/2019/06/NCHRP-737-Design-Guidance-for-High-Speed-to-Low-Speed-Transition-Zones-for-Rural-Highways.pdf) Read in a copy hosted by a sign manufacturer.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Torbic et al., *Design Guidance for High-Speed to Low-Speed Transition Zones for Rural Highways*, NCHRP Report 737 (Transportation Research Board, 2012), Figure 4-5, page 61 (PDF page 70).](https://carmanah.com/wp-content/uploads/2019/06/NCHRP-737-Design-Guidance-for-High-Speed-to-Low-Speed-Transition-Zones-for-Rural-Highways.pdf) Read in a copy hosted by a sign manufacturer.
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2C.40, "Reduced Speed Limit Ahead and Speed Zone Signs."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Andersson, *The Safety Effect of Danish Town Gates in Transition Zones between Rural and Urban Areas*, conference slides, slides 3, 11, 12, 16 and 17.](https://nmfv.dk/wp-content/uploads/2012/06/town_gates_in_transition_zones_2.pdf) The full report was not read.
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [CROW, *GOW30* design guide (provisional, May 2023), PDF pages 18 and 24, published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Hallmark, Knickerbocker and Hawkins, *Evaluation of Low Cost Traffic Calming for Rural Communities, Phase II*, Iowa DOT TR-630 (updated October 2013), PDF pp. 35 and 56.](https://publications.iowa.gov/15269/) It measured speed, not crashes.
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [Kennedy et al., *Psychological traffic calming*, TRL Report 641 (2005), Section 5.2.5.](https://strathprints.strath.ac.uk/20271/1/Kennedy_etal_TRL_641_2005_Psychological_traffic_calming.pdf)
