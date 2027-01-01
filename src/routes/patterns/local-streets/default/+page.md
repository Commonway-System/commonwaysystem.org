---
title: Default (Standard Local Street)
description: A two-way neighborhood street, 20 ft curb to curb and built for 20 mph, where driving through is not the point and people walking come first.
patternId: LOC-DEF-01
status: recommended
date: 2026-08-29
image: /patterns/loc-def-01-default-local-street.png
llms: A two-way neighborhood street, 20 ft curb to curb and built for 20 mph, where driving through is not the point and people walking come first. It carries up to 2,000 vehicles a day and is the baseline for every other Local street.
---

<script>
  import viewerData from '$lib/data/street-configs/loc-def-01'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'

  const guidanceRows = [
    {
      label: 'Speed',
      cells: [
        { summary: '20 mph, designed and posted.', content: ['20 mph, designed and posted. Finished streets are measured: 85 of 100 drivers at or under 20 mph.'] },
        { summary: 'No national figure. New Jersey designs for 25 mph.', content: ['The federal sign manual sets no speed for local streets. A limit other than the one in state law needs an engineering study that considers the setting.', { cite: 6 }, ' A state example, New Jersey: residential access streets are designed for a 25 mph limit.', { cite: 9 }] },
        { summary: '20 mph neighborhood zones; 30 mph at most.', content: ['Recommends 20 mph neighborhood zones and caps local streets at 30 mph.', { cite: 28 }] },
        { summary: 'City guide: 20 mph.', content: ['City example, Portland, Oregon: local streets have a 20 mph limit by law unless posted otherwise.', { cite: 15 }] },
        { summary: '30 km/h (19 mph).', content: ['30 km/h (19 mph) on access streets, the highest speed considered safe for mixing bikes with cars.', { cite: 25 }] },
      ],
    },
    {
      label: 'Roadway width',
      cells: [
        { summary: '20 ft curb to curb, no center line.', content: ['20 ft curb to curb, one undivided two-way roadway with no center line. Parking goes in bays outside the 20 ft. Two cars can pass slowly without pulling over.'] },
        { summary: 'No federal width found. States: 20 ft without parking.', content: ['No federal width was found. New Jersey: 20 ft where there is no parking, 28 ft with one parking lane, a 21 ft traveled way and a 7 ft parking lane.', { cite: 34 }, ' Oregon: 20 ft without parking, and two-way streets under 20 ft are not recommended.', { cite: 11 }, ' Center lines are required only on busier urban arterials and collectors and on streets with three or more lanes.', { cite: 6 }] },
        { summary: '10 ft lanes; nothing over 11 ft.', content: ['10 ft lanes suit urban streets, lanes over 11 ft should not be used, and quieter two-way streets may have no center line.', { cite: 2 }, ' Its Neighborhood Street drawing shows a 30 ft roadway, with parking.', { cite: 29 }] },
        { summary: 'City guides: 18 to 20 ft without parking.', content: ['City guide, Portland: 20 ft with one parking lane or none and 26 ft with two, in lower-density zones; 28 and 32 ft in others.', { cite: 10 }, ' City guide, Minneapolis: 18 to 20 ft without parking and typically 30 ft with parking on both sides, gutters included.', { cite: 35 }] },
        { summary: '5.80 m (19 ft).', content: ['5.80 m (19.0 ft) is the ideal width where bikes and cars share the roadway. It lets two trucks pass at walking pace.', { cite: 12 }, ' A city example, Utrecht, draws 5.00 m (16.4 ft) on a residential street.', { cite: 30 }] },
      ],
    },
    {
      label: 'Traffic volume (vehicles per day)',
      cells: [
        { summary: 'Up to 2,000.', content: ['Up to 2,000. Between 1,500 and 2,000, where Local and Collector ranges overlap, the street\'s job decides.'] },
        { summary: 'No national ceiling. New Jersey: up to 1,500.', content: ['FHWA says local roads carry no through traffic, without a number.', { cite: 8 }, ' New Jersey: 0 to 1,500 for residential access streets.', { cite: 9 }] },
        { summary: 'Bikes share the lane up to 2,000.', content: ['Where bikes share the lane, 500 is the target and up to 2,000 is workable if 95 of 100 drivers stay at or under 20 mph.', { cite: 7 }] },
        { summary: 'City guide: bike lanes from 3,000.', content: ['City guide, Portland: no ceiling given, but a local street that is a main bikeway gets bike lanes at 3,000 or more.', { cite: 10 }] },
        { summary: 'Low, without a number.', content: ['Through traffic is concentrated on bigger roads, so access streets carry little.', { cite: 25 }, { note: ' No national figure was found.' }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'Bikes share the roadway.', content: ['Bikes share the roadway at 20 mph and up to 2,000 vehicles a day. A street that can\'t meet both needs less traffic or 7 ft protected bike lanes, not paint.'] },
        { summary: 'Not researched.', content: [{ note: 'No federal rule for biking on local streets was read.' }] },
        { summary: 'Share the lane only when slow and quiet.', content: ['Sharing works only with managed speed and traffic and one lane each way. Above 25 mph or 6,000 vehicles a day, a protected lane is the only all-ages choice.', { cite: 7 }] },
        { summary: 'City guide: shared below 3,000 a day.', content: ['City guide, Portland: no added width for bike lanes on main bikeways under 3,000 vehicles a day; 6 ft each side above that.', { cite: 10 }] },
        { summary: 'Shared roadway, no bike lanes.', content: ['Bikes mix with cars and there are no bike lanes. On a main bike route, a bicycle street is preferred.', { cite: 12 }] },
      ],
    },
    {
      label: 'Sidewalks',
      cells: [
        { summary: 'Both sides, 6 ft clear; 5 ft where tight.', content: ['Both sides, with 6 ft kept clear of trees, poles and tables, or 5 ft where space is tight.'] },
        { summary: '4 ft clear, with passing spaces.', content: ['An accessibility floor: 4 ft clear, with a 5 ft passing space at least every 200 ft where the path is narrower than 5 ft.', { cite: 18 }, ' Law today for transit stops and federal property, not yet for ordinary streets.'] },
        { summary: '6 ft; 5 ft at the least.', content: ['6 ft desired and 5 ft the absolute minimum, on both sides of every urban street.', { cite: 19 }] },
        { summary: 'City guide: 6 ft clear.', content: ['City guide, Seattle: 6 ft clear on both sides of a neighborhood street.', { cite: 20 }] },
        { summary: 'City example: 2 m (6.6 ft).', content: ['A city example, Utrecht: 2 m (6.6 ft) at the least for a sidewalk with street lights beside gardens, in one of its district plans.', { cite: 30 }] },
      ],
    },
    {
      label: 'Slowing features',
      cells: [
        { summary: 'Every 200 to 250 ft on straight stretches.', content: ['Every 200 to 250 ft on straight stretches. Raised corners, mini-roundabouts and traffic circles count.'] },
        { summary: 'Not researched.', content: [{ note: 'FHWA points low-speed streets to its Traffic Calming ePrimer, which could not be opened.' }] },
        { summary: 'Humps every 150 to 300 ft.', content: ['Humps and cushions typically 150 to 300 ft apart, 500 ft at most.', { cite: 14 }] },
        { summary: 'City guide: no bumps on main fire routes.', content: ['City example, Portland: 14 ft long, 3 in high speed bumps on local streets, and none on major or secondary emergency routes.', { cite: 15 }] },
        { summary: 'Raised features at corners and crossings.', content: ['For 30 km/h streets with more traffic than this one: short straight stretches, with humps or raised tables at entries, junctions and crossings.', { cite: 12 }] },
      ],
    },
    {
      label: 'Where two Local streets meet',
      cells: [
        { summary: 'Mini-roundabout or raised intersection.', content: ['A mini-roundabout or raised intersection. Two-way stop signs that alternate from corner to corner are the minimum. No signals, and no all-way stops to slow traffic.'] },
        { summary: 'No control possible under 1,000 a day.', content: ['A corner may go without signs where, among other things, fewer than 1,000 vehicles, bikes and people enter a day, sight lines are good and no crosswalk is marked. Stop and yield signs may not be used to control speed.', { cite: 6 }] },
        { summary: 'Raised intersection or mini-roundabout.', content: ['Yield-controlled raised intersections and mini-roundabouts are preferred over signals under 20 mph and 3,000 vehicles a day.', { cite: 17 }] },
        { summary: 'City guide: traffic circles.', content: ['City guide, Seattle: traffic circles at corners with yield signs or none, with a curb no higher than 4 in so fire trucks can cross it.', { cite: 33 }] },
        { summary: 'Equal priority.', content: ['Two access streets normally meet as equals, and drivers yield to traffic from the right.', { cite: 12 }, { note: ' No current Dutch mini-roundabout guidance was found.' }] },
      ],
    },
    {
      label: 'Parking',
      cells: [
        { summary: '7 ft bays outside the 20 ft roadway.', content: ['None on the 20 ft roadway. Where it is needed, 7 ft bays between the trees, ending well before each corner.'] },
        { summary: 'State example: 7 ft.', content: ['New Jersey: 7 ft parking lanes.', { cite: 34 }, ' Oregon warns that 21 to 24 ft streets without parking invite illegal parking.', { cite: 11 }] },
        { summary: '7 to 9 ft.', content: ['Parking lanes generally 7 to 9 ft.', { cite: 2 }] },
        { summary: 'City guide: allowed on both sides.', content: ['City guide, Portland: two parking lanes are standard, on a 26 ft roadway in lower-density zones.', { cite: 10 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch parking rule for access streets was found.' }] },
      ],
    },
    {
      label: 'Fire access',
      cells: [
        { summary: '20 ft clear.', content: ['20 ft clear, which the roadway itself provides.'] },
        { summary: 'Model code: 20 ft. Some states defer to street standards.', content: ['The model fire code asks for at least 20 ft.', { cite: 13 }, ' In Oregon, city and county street standards override the fire code, after the fire department is consulted.', { cite: 31 }] },
        { summary: 'No width. Trucks may use the whole street.', content: ['No clear width given. Emergency vehicles may use the full street in both directions.', { cite: 32 }] },
        { summary: 'City example: parking can be banned.', content: ['City example, Portland: the fire chief may ban parking on a street under 32 ft wide where access is a problem.', { cite: 23 }] },
        { summary: 'City example: 3.25 m plus clearance.', content: ['A city example, Utrecht, for emergency routes: 3.25 m (10.7 ft) of roadway with 0.5 m (1.6 ft) clear on each side.', { cite: 30 }] },
      ],
    },
  ]
</script>

A two-way neighborhood street, 20 ft curb to curb and built for 20 mph, where driving through is not the point and people walking come first. It is the baseline: every other Local pattern is described by how it differs from this one.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

## Where this pattern applies

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Core is an edge case, and so is Rural. Farm and rural-residential places more often need a [Rural Collector / Farm-to-Market Road](/patterns/collectors/rural-collector/), because a Local street needs enough nearby homes and shops to serve. Undeveloped places are unlikely to have a Local street at all, for the same reason.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]} guideLink={false}>
20 mph, designed and posted. The street's shape has to make 20 mph the comfortable speed, the idea behind FHWA's self-enforcing roads.<Citation index={1} /> That report covers rural highways at 35 mph and up, so it supports the idea, not this number.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight'] }]}>
The normal Local order. It follows from a Local street's job, which is reaching places rather than passing through. Another Local pattern changes the order only when its whole purpose is one kind of use, for example <a href="/patterns/local-streets/alley/">Alley</a> (service vehicles move up to second) or <a href="/patterns/local-streets/bicycle-boulevard/">Bicycle Boulevard / Neighborhood Greenway</a> (biking first).

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Relationship to other Local Typologies

The other Local patterns are departures from this one:

<div class="cw-tiles">

- **Different access:** [Alley](/patterns/local-streets/alley/), [Cul-de-sac](/patterns/local-streets/cul-de-sac/), [Frontage / Service Road](/patterns/local-streets/frontage-service-road/)
- **Different buildings:** [Main Street](/patterns/local-streets/main-street/)
- **Different way of sharing the road:** [Living Street / Woonerf](/patterns/local-streets/living-street-woonerf/), [Yield Street](/patterns/local-streets/yield-street/)
- **Closed at times:** [Festival Street](/patterns/local-streets/festival-street/), [School Street](/patterns/local-streets/school-street/)
- **Built around one way of getting around:** [Pedestrian Street](/patterns/local-streets/pedestrian-plaza/), [Local Transit](/patterns/local-streets/local-transit/), [Bicycle Boulevard / Neighborhood Greenway](/patterns/local-streets/bicycle-boulevard/), [Shared-Use Path](/patterns/local-streets/shared-use-path/)

</div>

## Where a Local street meets a bigger street

- **A quiet side street** gets a [Continuous Sidewalk / Raised Junction](/patterns/intersections/continuous-sidewalk/): the sidewalk carries straight across and drivers rise to cross it. Quiet means about 1,000 vehicles a day or fewer, at most one lane each way, and 20 mph or less.
- **Any other side street** gets a raised crossing that still looks like road.

Both get tactile warning strips, so blind people know where the roadway starts.

## Layered guidance across sources

The Commonway System column is the answer. The others show what it was built from. The Complete Streets coalition publishes no dimensions, so that column uses city guides, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Default Local street design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets with city guides, and Dutch practice" />

## Design notes

### Width

On this street two cars can pass slowly without pulling over. Where they can't, it is a [Yield Street](/patterns/local-streets/yield-street/) <IdPill id="LOC-YLD-07" />.

Beside the roadway, a planted strip of 6 ft holds large trees, and 4 ft is the least; see [Landscaped Buffer Strip](/patterns/elements/landscaped-buffer-strip/) <IdPill id="ELM-LBS-30" />. Driveways are allowed, and the sidewalk stays flat across each one.

Narrow is not proven safer at this speed. Across seven US cities, streets posted at 20 to 25 mph showed no significant difference in crashes between 9, 10, 11, 12 and 13 ft lanes.<Citation index={5} /> That removes the safety case for wide lanes without making one for narrow lanes.

### Traffic

The ceiling is 2,000 vehicles a day. A busier street needs its through traffic cut, for example with a [Modal Filter](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" />, or it is planned as a Collector. Between 1,500 and 2,000, a street meant for through trips is a Collector, and one that only serves its own block is Local. Yield Street and Living Street stop at 1,000. [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> is the one exception to the ceiling, at up to 6,000.

The evidence backs a ceiling and a limit on parking. In Auckland, New Zealand, the odds of a child being hit were 14 times higher at the busiest sites than at the quietest, and 8 times higher where the curb was densely parked (190 injured children).<Citation index={21} /> Only the abstract was read.

### Slowing features

A 20 mph sign does little by itself. In Portland, Oregon, lowering the limit left the median speed at 22 mph, and 85 of 100 drivers still drove up to 27, though fewer went over 30.<Citation index={4} /> London's 20 mph zones, built with humps, bends and raised junctions about every 100 m (330 ft), went with 42% fewer injuries.<Citation index={3} /> In Oakland, California, children living within a block of a hump had about half the odds of being hit in their neighborhood (100 injured children).<Citation index={26} />

Width alone won't do it either: on nearly 50 streets around San Francisco Bay, average speed differed by only about 4 mph between the narrowest and the widest.<Citation index={24} />

- **Normal choice:** a smooth hump, 3 in high and 12 to 14 ft long. See [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" />.
- **Bus routes:** no rows of full-width humps. Start with a narrower roadway, then speed cushions and long flat tables with a top of at least 24 ft. Raised crossings are built as long flat tables. No study was found showing that cushions alone hold 20 mph on a bus route.
- **Main fire routes:** speed cushions if the fire department agrees, and no traffic circles. Portland found that a hump could delay a fire truck by up to 11 seconds.<Citation index={15} />

### The speed test

A finished street has to pass: 85 of 100 drivers at or under 20 mph. If it fails, it gets more slowing features, not just signs. The pass mark is the Commonway System's own.

### Corners

- **Shape:** a 5 to 10 ft radius where two Local streets meet. Elsewhere, 10 ft, and up to 15.
- **Clear views:** no parked cars within 20 ft of a crossing. Low bike racks behind posts may use the space where local law allows. Trees may stand as close as 5 ft from the corner,<Citation index={22} /> and other plants within 30 ft stay under 2 ft tall. No study was found that measured the effect on crashes.
- **Alternating stop signs:** in British Columbia, adding them at residential corners that had none cut crashes by 51%.<Citation index={16} />
- **No signs at all:** only where about 150 or fewer vehicles a day enter the corner, sight lines are clear and no crosswalk is marked. That is the Commonway System's own limit, far below the federal 1,000.<Citation index={6} />
- **Existing corners:** a [traffic circle](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/) <IdPill id="ELM-NTC-46" /> is a low-cost fix, off main fire routes.

### Fire access

20 ft clear is normal, and this street meets it. Yield Street and Living Street may use 12 ft clear, each with its own conditions. Both need the fire department's written agreement every time. Beside a median, keep 20 ft clear on each side where local code says so.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Yield Street](/patterns/local-streets/yield-street/) <IdPill id="LOC-YLD-07" /> (the narrower version, where two cars can't pass)
- [Bicycle Boulevard / Neighborhood Greenway](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> (the same street with less traffic and safe crossings for a bike route)
- [Continuous Sidewalk / Raised Junction](/patterns/intersections/continuous-sidewalk/) <IdPill id="INT-CSJ-06" /> (where a quiet Local street meets a Collector)
- [Stop / Yield (Two-Way)](/patterns/intersections/stop-yield/) <IdPill id="INT-SYD-05" /> (the minimum where two Local streets meet)
- [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" /> (the baseline one step up)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FHWA, *Self-Enforcing Roadways: A Guidance Report*, FHWA-HRT-17-098 (2018), pages 3 to 4.](https://highways.dot.gov/research/publications/safety/FHWA-HRT-17-098)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Lane Width."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [C. Grundy et al., "Effect of 20 mph traffic speed zones on road injuries in London, 1986-2006," *BMJ* 339 (2009), b4469.](https://pmc.ncbi.nlm.nih.gov/articles/PMC2791801/)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [J. Anderson, C. Monsere and S. Kothuri, *Effect of Residential Street Speed Limit Reduction from 25 to 20 mi/hr on Driving Speeds in Portland, Oregon*, Portland State University (2020): 58 sites, no comparison streets.](https://bikeportland.org/wp-content/uploads/2020/12/pbot-20-mph-speed-study-finalv5.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Johns Hopkins Bloomberg School of Public Health, *A National Investigation on the Impacts of Lane Width on Traffic Safety* (2023), Table 11 (page 77): crashes between intersections only.](https://narrowlanes.americanhealth.jhu.edu/report/JHU-2023-Narrowing-Travel-Lanes-Report.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 2B.06 (stop and yield signs), 2B.09 (no intersection control), 2B.21 (speed limits) and 3B.02 (center lines).](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Designing Bikeways for All Ages and Abilities" and "Bike Boulevards."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [FHWA, *Highway Functional Classification: Concepts, Criteria and Procedures*, 2023 Edition, Section 3.1.6 and Table 3-4.](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21 (September 2023 text), Sections 5:21-4.19 (daily traffic by street type) and 5:21-4.20 (design speed).](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [Portland Bureau of Transportation, *Development Review Manual: Creating Public Streets and Connections*, Table 1 (city guide).](https://www.portland.gov/transportation/documents/pbot-development-review-manual-creating-public-streets-and-connections/download)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [State of Oregon, *Neighborhood Street Design Guidelines* (November 2000), pages 12 and 16 to 20, from New Jersey DOT's copy.](https://nj.gov/transportation/works/njfit/pdf/neighstreet.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF pages 9 to 19, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [2021 Seattle Fire Code, Appendix D, page D-1, which reprints the model International Fire Code's note on its 20 ft minimum.](https://seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf) The model code's own Section 503 was not read.
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Vehicle Speed and Volume Management."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/vehicle-speed-and-volume-management/)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [Portland Bureau of Transportation, *Standard Drawing Report P-440*, speed bumps, pages 1 to 2.](https://www.portland.gov/transportation/engineering/documents/standard-drawing-report-p-440-0/download)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [K. El-Basyouny and T. Sayed (2010), stop signs at uncontrolled residential intersections in British Columbia, as recorded in FHWA's CMF Clearinghouse, CMF 2716.](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=2716) The study itself was not read.
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Raised Intersections."](https://nacto.org/publication/urban-street-design-guide/intersections/raised-intersections/)
18. <span id="ref-18"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R302.2 and R302.3.](https://www.access-board.gov/prowag/complete.html)
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Sidewalk Design."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-design/)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Streets Illustrated*, "Neighborhood Yield" street type (city guide).](https://streetsillustrated.seattle.gov/street-type-standards/neighborhood-yield/)
21. <span id="ref-21"></span><EvidenceChip tier="evidence" /> [I. Roberts et al., "Effect of environmental factors on risk of injury of child pedestrians by motor vehicles: a case-control study," *BMJ* 310 (1995), pages 91 to 94.](https://pmc.ncbi.nlm.nih.gov/articles/PMC2548498) Only the abstract was read.
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Visibility / Sight Distance."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/visibility-sight-distance/)
23. <span id="ref-23"></span><EvidenceChip tier="legal" /> [Portland City Code 31.30.020, no-parking areas for fire access.](https://www.portland.gov/code/31/30/020)
24. <span id="ref-24"></span><EvidenceChip tier="evidence" /> [J. Daisa and J. Peers, "Narrow Residential Streets: Do They Really Slow Down Speeds?," pages 2 to 5, from the city of Golden Valley, Minnesota.](https://www.goldenvalleymn.gov/DocumentCenter/View/507/Narrow-Residential-Streets-Do-They-Really-Slow-Down-Speeds-PDF)
25. <span id="ref-25"></span><EvidenceChip tier="evidence" /> [P. Schepers et al., "Road safety and bicycle usage impacts of unbundling vehicular and cycle traffic in Dutch urban networks," *European Journal of Transport and Infrastructure Research* 13(3) (2013), pages 221 to 238.](https://journals.open.tudelft.nl/ejtir/article/download/3000/3187/8330)
26. <span id="ref-26"></span><EvidenceChip tier="evidence" /> [J. Tester et al., "A Matched Case-Control Study Evaluating the Effectiveness of Speed Humps in Reducing Child Pedestrian Injuries," *American Journal of Public Health* (2004).](https://pmc.ncbi.nlm.nih.gov/articles/PMC1448312)
27. <span id="ref-27"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21-4.2, Table 4.3 (June 2007 supplement, from the New Jersey State Library).](https://dspace.njstatelib.org/server/api/core/bitstreams/4f5476ea-fc87-4f40-88cf-cef4ed65a4bd/content) Reference 34 has the current table.
28. <span id="ref-28"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Design Speed."](https://nacto.org/publication/urban-street-design-guide/design-controls/design-speed/)
29. <span id="ref-29"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Neighborhood Street."](https://nacto.org/publication/urban-street-design-guide/streets/neighborhood-street/)
30. <span id="ref-30"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF pages 47 (emergency routes), 119 (sidewalk width, Leidsche Rijn) and 120 (residential street profile), in Dutch.](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
31. <span id="ref-31"></span><EvidenceChip tier="legal" /> [Oregon Revised Statutes 368.039, local road standards and fire codes.](https://oregon.public.law/statutes/ors_368.039)
32. <span id="ref-32"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Design Vehicle."](https://nacto.org/publication/urban-street-design-guide/design-controls/design-vehicle/)
33. <span id="ref-33"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Streets Illustrated*, "Traffic Calming" (city guide).](https://streetsillustrated.seattle.gov/design-standards/trafficcalming/)
34. <span id="ref-34"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21 (September 2023 text), Table 4.3, Illustration 2 and Section 5:21-4.5(g).](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
35. <span id="ref-35"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Urban Neighborhood," Figure 2.3.1 (city guide).](https://sdg.minneapolismn.gov/street-types-urban-neighborhood.html)
