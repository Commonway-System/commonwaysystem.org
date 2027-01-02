---
title: Traffic Calming
description: Changing the shape of a street so that drivers go slower and fewer cars cut through, and how to choose the tools for each kind of street.
date: 2027-01-01
llms: "What traffic calming is and why speed matters, using the AAA Foundation's 2011 pedestrian injury and death figures; the ideas behind it (design speed equals posted speed, self-enforcing streets, traffic volume as well as speed); a toolbox linked to each pattern and Retrofit Strategy; how to choose by street type, with spacing, bus and fire route rules and the 85 of 100 speed test; what doesn't work (signs alone, all-way stops for speed, rumble strips in town); the evidence from a Cochrane review, Elvik's meta-analysis and London's 20 mph zones; emergency response, snow, noise and diverted traffic; and how to ask for it."
---

<script>
  import { Citation, EvidenceChip, IdPill, RelatedMedia, Diagram } from '$lib/theme/components'
  import SceneChoices from '$lib/theme/components/diagrams/SceneChoices.svelte'
  import * as diagrams from '$lib/data/guide-diagrams/traffic-calming'
</script>

_Streets that ask drivers to slow down, and mean it_

<SceneChoices data={diagrams.opening} />

A person walking who is hit at 23 mph has about a 1 in 10 chance of dying. At 42 mph it is 1 in 2, and at 58 mph it is 9 in 10.<Citation index={1} />

Traffic calming keeps drivers at the low end of that range. It changes the shape of a street so that driving slowly feels normal, and can cut the number of cars using it as a shortcut.

## Why speed matters

A slower driver has more time to see a child step out, needs less room to stop, and does less harm in a crash.

| Chance for a person walking who is hit | Severe injury | Death |
| --- | --- | --- |
| 10% | 16 mph | 23 mph |
| 25% | 23 mph | 32 mph |
| 50% | 31 mph | 42 mph |
| 75% | 39 mph | 50 mph |
| 90% | 46 mph | 58 mph |

These are averages from US crashes between 1994 and 1998, adjusted to match people hit in 2007 to 2009.<Citation index={1} /> Older people are at greater risk at every speed: a 70-year-old hit at 25 mph faces about the same risk of severe injury or death as a 30-year-old hit at 35.<Citation index={1} />

<Diagram data={diagrams.risks} />

## The ideas behind it

<div class="cw-options">

**Design speed equals posted speed.** The design speed is the speed the street's shape makes comfortable. The Commonway System sets it equal to the posted limit. The one exception is a Living Street, Alley or Festival Street where state law blocks the right limit: design for the lower speed anyway, post the lowest legal limit, add an advisory sign and ask the state for the lower limit. See [Design Speed and Speed Limits](/guide/design-speed/).

**A street should enforce itself.** Federal highway researchers call this a self-enforcing road: one whose layout leads drivers to the intended speed.<Citation index={2} /> Their report covers rural highways at 35 mph and up, so it supports the idea, not any number on a neighborhood street.

**Volume matters too.** A slow street with thousands of cars is still hard to cross. Most Local streets carry at most 2,000 vehicles a day, Yield Street and Living Street 1,000, and a Bicycle Boulevard aims for 1,000. [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> is the exception, up to 6,000. In Auckland, New Zealand, children at the busiest sites had 14 times the odds of being hit as those at the quietest (190 injured children; only the abstract was read).<Citation index={3} />

</div>

## The toolbox

| Tool | What it does | Where it fits |
| --- | --- | --- |
| [Vertical Speed Control](/patterns/elements/vertical-speed-control/) | Humps, tables, cushions and raised crosswalks | Local streets; raised crossings up to 30 mph |
| [Curb Extension](/patterns/elements/curb-extension/) | Narrows the crossing and tightens the corner | Streets with a parking lane or shoulder |
| [Mini-Roundabout or traffic circle](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/) | Makes drivers steer around a center island | Small intersections; mini-roundabouts are Recommended, traffic circles Situational / Discouraged |
| [Median Island](/patterns/elements/median-island/) | Controls turns and separates directions | Recommended for turns; Situational / Discouraged for slowing local traffic, where a short island alone is unproven |
| [Continuous Sidewalk](/patterns/intersections/continuous-sidewalk/) | Drivers climb over the sidewalk to enter a side street | Quiet, narrow, 20 mph side streets |
| [Modal Filter](/patterns/elements/modal-filter-point-closure/) | Stops through cars; walking and biking carry on | Streets used as shortcuts |
| [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/) | Marks where a fast road becomes a town street | The edge of town |

<Diagram data={diagrams.tools} />

Bigger changes have their own Retrofit Strategies:

<div class="cw-links">

- [Lane diet](/retrofits/corridor/lane-diet/) <IdPill id="RFT-CDR-03" /> (narrower lanes, freeing room for planting, sidewalk or buffer)
- [Four-to-three lane road diet](/retrofits/corridor/four-to-three-lane-road-diet/) <IdPill id="RFT-CDR-01" /> (one less through lane and a center turn lane)
- [Modal filtering / Low Traffic Neighborhood](/retrofits/network/modal-filtering-low-traffic-neighborhood-retrofit/) <IdPill id="RFT-NET-01" /> (a set of filters across an area)
- [Superblock](/retrofits/network/superblock-retrofit/) <IdPill id="RFT-NET-02" /> (several blocks, through traffic kept to the edges)

</div>

The Federal Highway Administration credits the four-to-three lane road diet with 19 to 47% fewer crashes.<Citation index={4} />

## Choosing by street type

<Diagram data={diagrams.streetTypes} />

<div class="cw-options">

**Local streets.** This is where calming does most of its work. On a straight 20 mph street, slowing features come every 200 to 250 ft. The normal hump is a smooth one, 3 in high and 12 to 14 ft long. Raised corners, mini-roundabouts and traffic circles count toward the spacing. Yield Streets also slow drivers by being narrow with parked cars. See [Default Local](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" />.

**Shared streets.** A [Living Street](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" /> is designed for 10 mph, with features about every 100 ft. Humps alone won't do it: drivers cross a 3 in hump at about 13 to 15 mph.<Citation index={5} />

**Bus routes.** No rows of full-width humps. Start with a narrower roadway, then speed cushions (humps cut so a bus can straddle them) and long flat tables with a top at least 24 ft. No study was found showing that cushions alone hold 20 mph on a bus route.

**Main fire routes.** Speed cushions only if the fire department agrees, and no traffic circles. See [Emergencies, Floods and Snow](/guide/emergencies-weather/).

**Collectors.** Narrower lanes, curb extensions and [safe crossings](/patterns/intersections/midblock-crossing/) do more here than humps. Raised crosswalks go on streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day; [roundabout](/patterns/intersections/roundabout/) legs keep their own rule at any volume. Mini-roundabouts go up to 30 mph, and where they sit on a Collector, people biking need a separate path around the circle.

**Arterials and town edges.** Humps are not the tool. Speed comes from lane width (10 ft at 30 to 35 mph), roundabouts, fewer lanes, and a gateway where a rural road enters town.

</div>

### The speed test

A finished street has to pass a test on the road, not on paper. On a Default Local street, Bicycle Boulevard or Main Street, 85 of 100 drivers must be at or under 20 mph. On a Living Street or Alley designed for 10 mph, the figure is 15. A street that fails gets more slowing features, not just signs. The pass marks are the Commonway System's own.

## What doesn't work

<div class="cw-options">

**Signs alone.** In Portland, Oregon, lowering the limit on neighborhood streets from 25 to 20 mph left the typical (median) speed at 22, and 85 of 100 drivers still went up to 27, though fewer went over 30 (58 sites, no comparison streets).<Citation index={6} /> Seattle's new 25 mph signs on bigger streets cut speeds about 2 mph and injury crashes 18%, again with no comparison streets.<Citation index={7} /> A lower limit helps as a first step. It does not finish the job. The rule for signs is design first, then sign.

**All-way stops.** The federal manual forbids using stop signs to control speed.<Citation index={8} /> Use raised crossings, narrower roadways or mini-roundabouts instead.

**Rumble strips in town.** Strips warn drifting drivers; they don't hold speed down, and they are loud. The Commonway System puts none along streets of 35 mph or less. See [Rumble Strip](/patterns/elements/rumble-strip/) <IdPill id="ELM-RMS-07" />.

</div>

## How strong is the evidence

:::note
A Cochrane review pooled controlled before-and-after studies of area-wide calming and found about 15% fewer crashes causing injury. There were no randomized trials.<Citation index={9} />
:::

All 22 studies came from high-income countries. Its estimate for fatal crashes (21% fewer) was too uncertain to rule out chance.<Citation index={9} /> An earlier analysis of 33 studies also found about 15% fewer injury crashes: about 25% on residential streets and 10% on main roads. Many of those schemes also moved through traffic and rebuilt main roads, so the result is for the whole package.<Citation index={10} />

The clearest single result is London's 20 mph zones, built with physical features. Across two decades of records, casualties inside them fell 42% after allowing for the city-wide trend. Casualties nearby also fell, by about 8%, so the harm did not simply move next door.<Citation index={11} />

## Fair questions

<div class="cw-options">

**Won't it slow fire trucks?** Some of it will. Portland measured up to about 11 seconds of delay per hump and about 1 to 11 seconds per traffic circle.<Citation index={12} /> In London, brigade response times showed no measurable change after low traffic neighborhoods went in, though crews more often named calming as a cause of delay and less often named traffic.<Citation index={13} /> No study of ambulance times was found. Agree on the routes with the fire department before building.

**Can you plow it?** Yes, with care. Pennsylvania's handbook ranks raised features as the hardest to plow.<Citation index={14} /> Mark them, and plan snow storage.

**Is it noisier?** Humps usually quiet cars, but empty trucks with steel springs can get louder.<Citation index={5} />

**Won't traffic just move to the next street?** Some can. When Portland added diverters on one street, its traffic fell 34 to 75% and one side street gained 467 vehicles a day.<Citation index={15} /> In London, injuries on the roads around low traffic neighborhoods showed no measurable change.<Citation index={16} /> Count the nearby streets before and after, and treat an area rather than one block.

</div>

## How to get it on your street

<div class="cw-ranked">

1. **Measure first.** Ask for a speed and traffic count. "85 of 100 drivers are at 31 mph" is harder to dismiss than "people drive too fast."
2. **Ask what the city's rule is.** Humps are outside the federal sign and signal manual, so each city writes its own criteria.
3. **Ask for the area, not one block,** so that cars don't just shift over.
4. **Try it in paint and posts** where that is safe. See [Construction Methodology](/guide/construction-methodology-spectrum/). At a signal corner where drivers turn right on green across people walking, build in concrete unless that turn is banned or has its own phase.
5. **Watch the repaving schedule.** It is often the cheapest moment to change a street.

</div>

[How Road Changes Actually Happen](/guide/make-it-happen/) shows how to find the government that owns the street and which kind of request to file.

<RelatedMedia id="/guide/traffic-calming/" />

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Tefft, B.C., *Impact Speed and a Pedestrian's Risk of Severe Injury or Death*, AAA Foundation for Traffic Safety (2011).](https://aaafoundation.org/research/impact-speed-pedestrians-risk-severe-injury-death/)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [FHWA, *Self-Enforcing Roadways: A Guidance Report*, FHWA-HRT-17-098 (2018), pages 3 to 4.](https://highways.dot.gov/research/publications/safety/FHWA-HRT-17-098)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Roberts, I. et al., "Effect of environmental factors on risk of injury of child pedestrians by motor vehicles: a case-control study," *BMJ* 310 (1995), 91 to 94.](https://pmc.ncbi.nlm.nih.gov/articles/PMC2548498/) Only the abstract was read.
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [FHWA, "Road Diets (Roadway Reconfiguration)," Proven Safety Countermeasures.](https://highways.dot.gov/safety/proven-safety-countermeasures/road-diets-roadway-reconfiguration)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [UK Department for Transport, Local Transport Note 1/07, *Traffic Calming* (2007).](https://assets.publishing.service.gov.uk/media/5f622dfee90e072bc4ec886c/ltn-1-07_Traffic-calming-guidance.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Anderson, J., Monsere, C. and Kothuri, S., *Effect of Residential Street Speed Limit Reduction from 25 to 20 mi/hr on Driving Speeds in Portland, Oregon*, Portland State University (2020).](https://bikeportland.org/wp-content/uploads/2020/12/pbot-20-mph-speed-study-finalv5.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Seattle Department of Transportation, *Speed Limit Case Studies* (July 2020).](https://www.seattle.gov/documents/Departments/SDOT/VisionZero/SpeedLimit_CaseStudies_Report.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2B.06.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Bunn, F. et al., "Area-wide traffic calming for preventing traffic related injuries," *Cochrane Database of Systematic Reviews* (2003), CD003110.](https://pmc.ncbi.nlm.nih.gov/articles/PMC8693445/)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Elvik, R., "Area-wide urban traffic calming schemes: a meta-analysis of safety effects," *Accident Analysis & Prevention* 33 (2001), 327 to 336.](https://pubmed.ncbi.nlm.nih.gov/11235794/) Only the abstract was read.
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [Grundy, C. et al., "Effect of 20 mph traffic speed zones on road injuries in London, 1986-2006," *BMJ* 339 (2009), b4469.](https://pmc.ncbi.nlm.nih.gov/articles/PMC2791801/)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [City of Portland, Oregon, *Standard Drawing Report P-440*, speed bumps, with appendices.](https://www.portland.gov/transportation/engineering/documents/standard-drawing-report-p-440-0/download)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [Goodman, A. et al., "The Impact of 2020 Low Traffic Neighbourhoods on Fire Service Emergency Response Times, in London, UK," *Findings* (2021).](https://researchonline.lshtm.ac.uk/id/eprint/4674971/) Only the abstract was read.
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [Pennsylvania Department of Transportation, Publication 383, *Traffic Calming Handbook* (July 2012).](https://www.franklintownship.us/sites/g/files/vyhlif5586/f/news/pub_383.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [City of Portland, *SE Clinton Neighborhood Greenway Enhancement Project Report* (November 2016), pages 6 to 7.](https://www.portland.gov/sites/default/files/2020-09/clinton-final-report-11-29-16-619458.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [Furlong, J. et al., "Low Traffic Neighbourhoods in London reduce road traffic injuries: a controlled before-and-after analysis (2012-2024)," *Injury Prevention* (2025).](https://researchonline.lshtm.ac.uk/id/eprint/4676732) Only the abstract was read.
