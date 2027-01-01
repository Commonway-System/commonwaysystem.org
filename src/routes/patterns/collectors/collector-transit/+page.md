---
title: Collector Transit
description: A Collector street with a bus route on it, where buses stop in the lane at boarding islands, bike lanes pass behind, and the street keeps its 30 mph speed.
patternId: COL-CTR-05
status: recommended
date: 2026-08-29
image: /patterns/col-ctr-05-collector-transit.png
llms: A Collector street with a designated bus route, at 30 mph, with 11 ft lanes, stops in the lane at boarding islands and bike lanes behind them. It is what a Collector looks like with transit, not a step up from another street.
---

<script>
  import viewerData from '$lib/data/street-configs/col-ctr-05'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  const na = (summary, why) => ({ summary, content: [{ note: why }] })
  const coalition = (summary, text) => ({ summary, content: [text, { cite: 27 }] })
  const guidanceRows = [
    {
      label: 'Speed and slowing',
      cells: [
        { summary: '30 mph, designed and posted.', content: ['30 mph, designed and posted, held by narrow lanes, buses stopping in the lane, refuge islands and long flat tables. No rows of humps. There is no 35 mph option.'] },
        { summary: 'Raised crossings up to 30 mph.', content: [{ note: 'No federal speed for a Collector bus street was found. ' }, 'FHWA\'s crossing table lists raised crosswalks only on two- and three-lane streets at 30 mph or less with under 9,000 vehicles a day.', { cite: 15 }] },
        na('Not researched.', 'No NACTO speed figure for this street was rechecked.'),
        coalition('Narrower lanes, curb extensions, roundabouts.', 'The coalition lists narrower lanes, curb extensions and roundabouts, without figures.'),
        { summary: 'Authorities differ: 30 to 50 km/h.', content: ['CROW has provisional guidance for a 30 km/h (19 mph) distributor road, with fewer raised features on bus routes.', { cite: 19 }, ' A Dutch transit authority asks for 50 km/h (31 mph) on much of its network.', { cite: 20 }] },
      ],
    },
    {
      label: 'Travel lane width',
      cells: [
        { summary: '11 ft, one lane each way.', content: ['11 ft, one lane each way. ', { href: '/patterns/collectors/default/', label: 'Default (Standard Collector)' }, ' uses 10 ft; buses share these.'] },
        { summary: '12 ft best; 11 ft at least.', content: ['Texas: lanes that carry buses are best at 12 ft or more, and no less than 11 ft.', { cite: 13 }] },
        { summary: '10 ft; 11 ft allowed on bus routes.', content: ['10 ft, with one 11 ft lane each way allowed on bus and truck routes.', { cite: 2 }] },
        { summary: 'City guides: 11 ft.', content: ['City guides: Seattle plans 11 ft lanes for transit.', { cite: 10 }, ' Sacramento asks for no less than 11 ft.', { cite: 11 }] },
        { summary: 'Whole roadway: 6.5 to 7 m (21.3 to 23 ft).', content: ['A width for the whole roadway: 6.50 m (21.3 ft) at 30 km/h on a bus route and 7.00 m (23 ft) at 50 km/h.', { cite: 19 }, ' A province asks for at least 3.25 m (10.7 ft) a bus lane.', { cite: 18 }] },
      ],
    },
    {
      label: 'Bus lanes',
      cells: [
        { summary: 'Shared lanes; bus lanes from about 15 buses an hour, with delay.', content: ['Buses share the travel lane. Bus lanes come in from about 15 buses in the peak hour together with measured delay, both, not either. Take the space from parking or a spare lane, never by widening.'] },
        na('No trigger read.', 'No federal or state trigger for a bus lane on a two-lane street was read.'),
        { summary: '10 to 30 buses an hour: designated or peak-only lanes.', content: ['At 4 to 10 buses in the peak hour, better stops. At 10 to 30, designated or peak-only lanes.', { cite: 5 }] },
        { summary: 'Agency guide: 15 or more in the peak hour.', content: ['The coalition lists designated bus lanes, with no trigger.', { cite: 27 }, ' Transit agency guide, British Columbia: consider them at 15 or more buses in the peak hour.', { cite: 8 }] },
        { summary: 'Not for one line at up to 8 an hour.', content: ['A province calls separate bus infrastructure unrealistic for one line running up to 8 times an hour each way.', { cite: 18 }] },
      ],
    },
    {
      label: 'Traffic and buses',
      cells: [
        { summary: 'About 1,500 to 6,000 vehicles a day.', content: ['About 1,500 to 6,000 vehicles a day, as on Default. A Local street with more than 2,000, or more than 8 buses an hour both ways together, is worth looking at as this pattern.'] },
        { summary: 'Urban collectors: 1,100 to 6,300.', content: ['1,100 to 6,300 vehicles a day is typical of urban collectors. FHWA uses this to classify roads, not as a limit.', { cite: 24 }] },
        na('No figure read.', 'No NACTO traffic limit for this street was read.'),
        na('Not specified.', 'The coalition gives no traffic figure.'),
        na('No matching figure.', 'CROW\'s limits for a 30 km/h distributor assume bike lanes on the roadway, not the separate paths shown here.'),
      ],
    },
    {
      label: 'Bike lanes and sidewalks',
      cells: [
        { summary: '7 ft raised one-way lanes, 6 ft sidewalks.', content: ['A 7 ft one-way bike lane raised beside a 6 ft sidewalk on each side, wider downtown, with an 8 ft planted strip toward the road. The lane runs behind every stop and narrows to 5 ft beside an island.'] },
        { summary: '7 ft or more preferred.', content: ['FHWA prefers separated bike lanes 7 ft or wider, with at least 3 ft of buffer beside parking.', { cite: 14 }] },
        { summary: '6 to 9 ft lanes; 5 to 7 ft sidewalks.', content: ['Protected bike lanes 6 to 9 ft preferred, 5 ft at least, with a buffer of at least 2 ft.', { cite: 3 }, ' Residential sidewalks 5 to 7 ft clear.', { cite: 7 }] },
        { summary: 'City guides: 5 ft sidewalk; 18 in buffer at least.', content: ['City guides: Sacramento asks for sidewalks at least 5 ft wide on collectors.', { cite: 11 }, ' Washington, DC asks for a buffer of at least 18 in, preferably 3 ft.', { cite: 17 }] },
        { summary: 'One town: 1.9 m paths, 2.0 m sidewalks.', content: ['One built street, Diepenbrocklaan in Nieuwegein: 1.9 m (6.2 ft) bike paths behind the stops and 2.0 m (6.6 ft) sidewalks.', { cite: 18 }] },
      ],
    },
    {
      label: 'Bus stops',
      cells: [
        { summary: 'In the lane, at a 10 ft boarding island.', content: ['Buses stop in the lane at a boarding island, 10 ft wide, 8 ft only on an existing street where 10 won\'t fit. Raised crossings over the bike lane, near each end, with warning and guiding strips, bikes yielding, and an 8 by 5 ft clear space at the front door.'] },
        { summary: 'Clear space of 8 by 5 ft.', content: ['A level space 8 ft deep from the curb and 5 ft along it at each accessible door. This part is law today.', { cite: 25 }, ' FHWA draws an island with a bike lane crosswalk at least 6 ft wide.', { cite: 14 }] },
        { summary: 'Islands 9 ft or more; 8 ft with no amenities.', content: ['A boarding island at least 9 ft wide, or 8 ft with no amenities, and 35 ft long at least for a 40 ft bus.', { cite: 4 }] },
        { summary: 'County guide: 8 ft at least, 10 ft better.', content: ['County guide, Montgomery County, Maryland: islands no less than 8 ft and preferably 10 ft, with railings up to 3 ft along the bike side.', { cite: 16 }] },
        { summary: 'In the lane, bike paths behind.', content: ['Diepenbrocklaan: platforms beside the lane on a raised table over 18 m (59 ft) long, bike paths behind, and a median that stops cars passing the bus.', { cite: 18 }] },
      ],
    },
    {
      label: 'Stop spacing and placement',
      cells: [
        { summary: '1,000 to 1,300 ft. Just past a crossing.', content: ['Stops 1,000 to 1,300 ft apart. At a crossing without a signal, just past it: build a refuge island first and stop at least 20 ft beyond. At a signal with one lane each way, just before it, so cars waiting behind the bus don\'t block the crossing.'] },
        { summary: 'Stops beyond the crosswalk.', content: ['FHWA: put bus stops downstream of a crosswalk, not on its approach.', { cite: 15 }] },
        { summary: 'Far side preferred; near side at stop signs.', content: ['Far-side stops are generally preferred. At stop signs with one lane each way, near side, so the bus stops once.', { cite: 6 }] },
        { summary: 'Agency guide: 300 to 500 m frequent routes.', content: ['Transit agency guide, British Columbia: 250 to 300 m (820 to 980 ft) on local routes, 300 to 500 m (980 to 1,640 ft) on frequent ones. Just past a crossing at 50 km/h: 65 m (213 ft), or 6 m (20 ft) with a refuge.', { cite: 8 }] },
        na('Not researched.', 'No Dutch spacing figure was read.'),
      ],
    },
    {
      label: 'Intersections',
      cells: [
        { summary: 'Roundabout first; raised crossings.', content: ['Where it meets a Collector or an Arterial, a ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, ' first. Where it meets a Local street, a ', { href: '/patterns/intersections/continuous-sidewalk/', label: 'continuous sidewalk or raised crossing' }, '. Raised crossings on the bus route are long flat tables, at least 24 ft on top.'] },
        { summary: 'Raised crosswalks on two or three lanes.', content: ['Raised crosswalks only on two- and three-lane streets at 30 mph or less with under 9,000 vehicles a day.', { cite: 15 }] },
        na('Not researched.', 'No NACTO choice between roundabouts and signals on bus streets was read.'),
        coalition('Roundabouts listed.', 'The coalition lists roundabouts as a typical element.'),
        { summary: 'Transit agencies are wary of roundabouts.', content: ['A transit authority says roundabouts do not fit comfortable bus travel in principle.', { cite: 20 }, ' A province names the lost comfort and priority, and shows fixes such as a bus bypass.', { cite: 18 }] },
      ],
    },
    {
      label: 'Parking and driveways',
      cells: [
        { summary: 'No parking by default; one driveway per block face.', content: ['No parking by default. Where it stays, a 7 ft lane with a 3 ft door buffer, ending 30 ft before a crossing. No more than one driveway per block face, and none across a stop.'] },
        { summary: 'No parking within 30 ft of a crosswalk.', content: ['No parking within 30 ft before a crosswalk at 26 to 35 mph.', { cite: 15 }] },
        na('Not researched.', 'No NACTO figure for this street was read.'),
        na('Not specified.', 'The coalition lists no parking or driveway rule.'),
        { summary: 'No parking on the roadway.', content: ['CROW\'s 30 km/h distributor: no parking or loading on the roadway or bike lanes. Driveways are allowed.', { cite: 19 }] },
      ],
    },
  ]
</script>

A Collector street with a designated bus route on it. This page shows what a Collector looks like when it has transit. It is not a step up from any other street.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="collector" />

The Overview illustration is based on a [photo by ITDP](https://www.flickr.com/photos/170736665@N05/52018769432), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Rural is an edge case. Undeveloped is an unlikely pairing.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[30]}>
30 mph, with no 35 mph option. Buses keep to it too.

</SpeedLimitSection>
<ModalHierarchySection classification="collector" rows={[{ tiers: ['transit', 'pedestrian', 'bicycle', 'vehicle', 'freight'] }]}>
Transit comes first because the bus route is what sets this street apart. That means buses win over parking and car delay, never over safe crossings or access to stops. The order is the Commonway System's own.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column is the answer. The others show what it was built from. The Complete Streets coalition publishes no dimensions, so that column also uses city, county and transit agency guides, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Collector Transit design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets with city and agency guides, and Dutch practice" />

## Design notes

Everything not covered here follows the [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" />. [Local Transit](/patterns/local-streets/local-transit/) <IdPill id="LOC-LTR-10" /> does the same job for a Local street.

### Why 11 ft

A study of 7,082 bus crashes in Austin, Texas found more sideswipes, mirror strikes and hits on fixed objects in outside lanes narrower than 11 ft.<Citation index={9} /> It compares streets and doesn't prove cause, and it found 12 ft better still. NACTO says 11 ft is allowed, not required.<Citation index={2} /> So 11 ft is a judgment.

### Stops

Stopping in the lane saves the bus from waiting to get back into traffic.<Citation index={1} /><Citation index={8} /> An island lets riders wait and board without standing in the bike lane.

The design is disputed. Groups of blind riders object to it; the American Council of the Blind asked for new ones to stop until research is done.<Citation index={22} /> One study found that people biking yielded only about half the time.<Citation index={23} /> No crash study of US islands that allows for traffic was found.

A stop where riders step off the bus straight into a bike lane is discouraged. England has paused new ones.<Citation index={21} />

Pull-out bays are discouraged too. A German study of bus stops found about 23 injury crashes a year for every 100 bays, against 9 for every 100 stops at the curb.<Citation index={26} /> It did not adjust for traffic, so read it as no clear safety gain from a bay.

Stops can sit closer or farther than 1,000 to 1,300 ft where hills, a hospital, a school or many older or disabled riders call for it, or where there is no safe way to cross. Those exceptions, and the range itself, are the Commonway System's own. See [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" /> for curb height and [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" /> for shelters and seats.

### Roundabouts

Roundabouts stay the first choice on a bus route, against the doubts of Dutch transit guidance. Where queues hold buses, give them a bypass. The exception for transit covers only buses or trains in their own lanes or tracks.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Local Transit](/patterns/local-streets/local-transit/) <IdPill id="LOC-LTR-10" /> (what a Local street looks like with transit)
- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (buses or trains in their own lanes)
- [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" /> (the same street without a bus route)
- [Bus Lane](/patterns/elements/bus-lane/) <IdPill id="ELM-BSL-47" /> (when sharing the lane is no longer enough)
- [Transit Signal Priority](/patterns/elements/transit-signal-priority/) <IdPill id="ELM-TSP-48" /> (helps where a signal stays)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Parking-lane reallocation](/retrofits/corridor/parking-lane-reallocation/) <IdPill id="RFT-CDR-05" />
- [Transit priority lane retrofit](/retrofits/corridor/transit-priority-lane-retrofit/) <IdPill id="RFT-CDR-06" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016).](https://nacto.org/publication/transit-street-design-guide/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Lane Width."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Designing Protected Bike Lanes."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/designing-protected-bike-lanes/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Boarding Islands."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/transit-stops/boarding-islands/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Transit Frequency & Volume."](https://nacto.org/publication/transit-street-design-guide/introduction/service-context/transit-frequency-volume/)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Stop Placement & Intersection Configuration."](https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/stop-placement-intersection-configuration/)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Sidewalk Zones."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-zones/)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [BC Transit (British Columbia, Canada), *On-Street Infrastructure Design Guide* (2026), PDF pages 14 to 16 (in-lane stops and bus lanes), 29 (stop spacing) and 34 (distance to crosswalks).](https://www.bctransit.com/wp-content/uploads/2026/08/BC-Transit-Infrastructure-Design-Guide-2026.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Dai, Hudson, Ettelman and Park, Texas A&M Transportation Institute, "The Influence of Lane Width on Bus Crashes," submitted manuscript (2019), pages 12 to 15.](https://pep.tti.tamu.edu/wp-content/uploads/2020/03/TRB-Submission-The-Influence-of-Lane-Width-on-Bus-Crashes.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [City of Seattle, *Streets Illustrated*, 3.10 "Transit" (city guide).](https://streetsillustrated.seattle.gov/design-standards/transit/)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [City of Sacramento, *Design and Procedures Manual*, Section 15 (2009), page 12.](https://www.cityofsacramento.gov/content/dam/portal/pw/Publications/Engineering/Development-Engineering/Design-Procedures-Manual/section15-street-design-standards.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [City of Springfield, Oregon, *Engineering Design Standards and Procedures*, Chapter 6 (2020), PDF page 2.](https://springfield-or.gov/wp-content/uploads/2020/04/Chapter-6-EDSPM-Amendments-as-adopted-1.21.2020.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 22.3, "Roadway Design" for transit.](https://www.txdot.gov/manuals/des/rdw/chapter-22-transit/22-3-roadway-design.html)
14. <span id="ref-14"></span><EvidenceChip tier="legal" /> [FHWA, *Separated Bike Lane Planning and Design Guide* (2015), PDF pages 77 and 93.](https://rosap.ntl.bts.gov/view/dot/50857/dot_50857_DS1.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="legal" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072, Table 1 and the parking and bus stop advice (PDF page 26).](https://rosap.ntl.bts.gov/view/dot/42852/dot_42852_DS1.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, Section 18, island bus stops (county guide).](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [District Department of Transportation, *Bicycle Facility Design Guide*, Version 2 (2020), PDF page 21 (city guide).](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> [Provincie Utrecht and Goudappel, *Aan de slag met OV: Realisatie OV-infrastructuur* (2022), PDF pages 51, 53 and 74 to 77, in Dutch.](https://www.provincie-utrecht.nl/media/7217)
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF pages 15 to 20, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [OV-bureau Groningen Drenthe (public transit authority), *Goed OV is tweerichtingsverkeer*, version 1.1 (2026), PDF pages 16 to 18, in Dutch.](https://ovbureau.nl/wp-content/uploads/2026/06/Hankdboek-Goed-OV-is-tweerichtingsverkeer-V1.1-juni-2026.pdf)
21. <span id="ref-21"></span><EvidenceChip tier="legal" /> [UK Department for Transport, *Floating bus stops: provision and design* (2026), statutory guidance for England.](https://www.gov.uk/government/publications/floating-bus-stops-provision-and-design/floating-bus-stops-provision-and-design)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [American Council of the Blind, comments to the US Department of Transportation on its proposed accessibility rule (2024). Advocacy, cited for what it argues.](https://www.acb.org/sites/default/files/ACB_DOT%20PROWAG%20NPRM_comments.docx)
23. <span id="ref-23"></span><EvidenceChip tier="evidence" /> [Transportation Research Board webinar slides, "Floating Transit Stops and Passengers with Vision Disabilities" (2023), slide 88.](https://www.alamedactc.org/wp-content/uploads/2024/11/TRB_Accesible_Bus_Stops_Study.pdf)
24. <span id="ref-24"></span><EvidenceChip tier="legal" /> [FHWA, *Highway Functional Classification: Concepts, Criteria and Procedures*, 2023 Edition, Table 3-6 (PDF page 29).](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
25. <span id="ref-25"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R309.1, "Transit Stops."](https://www.access-board.gov/prowag/complete.html)
26. <span id="ref-26"></span><EvidenceChip tier="evidence" /> [Baier and others, *Potenziale zur Verringerung des Unfallgeschehens an Haltestellen des ÖPNV/ÖPSV*, BASt report M 190 (2007), PDF page 49, in German.](https://bast.opus.hbz-nrw.de/files/166/M190.pdf)
27. <span id="ref-27"></span><EvidenceChip tier="precedent" /> [Smart Growth America, National Complete Streets Coalition, "About" page, typical Complete Street elements.](https://www.smartgrowthamerica.org/programs-and-coalitions/national-complete-streets-coalition/about/)
