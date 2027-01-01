---
title: Local Transit
description: A Local street with a bus route on it, where the roadway, stops and slowing features are shaped so buses can run without the street losing its 20 mph speed.
patternId: LOC-LTR-10
status: recommended
date: 2026-08-29
image: /patterns/loc-ltr-10-local-transit-2.png
llms: A Local street with a bus route on it, where the roadway, stops and slowing features are shaped so buses can run without the street losing its 20 mph speed. The roadway is 22 ft wide, and buses stop in the travel lane.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/loc-ltr-10'

  const guidanceRows = [
    {
      label: 'Speed',
      cells: [
        { summary: '20 mph, designed and posted.', content: ['20 mph, designed and posted, the same as any Local street.'] },
        { summary: 'No bus figure. Texas local streets: 25 to 30 mph.', content: [{ note: 'No federal or state speed for a local bus street was found.' }, ' Texas designs ordinary urban local streets, not bus streets, for 25 to 30 mph.', { cite: 20 }] },
        { summary: 'Low to moderate, no number.', content: ['Neighborhood transit streets run at low to moderate speeds.', { cite: 1 }, ' No number is given.'] },
        { summary: 'City guide: 20 to 25 mph.', content: ['City guide, Minneapolis: 20 mph design speed on Urban Neighborhood streets, a few of which carry buses,', { cite: 2 }, ' and 25 mph on Urban Neighborhood Connectors, the type that often does.', { cite: 22 }] },
        { summary: '30 km/h (19 mph).', content: ['30 km/h (19 mph) on access streets, some of which are important bus routes.', { cite: 3 }] },
      ],
    },
    {
      label: 'Roadway width, curb to curb',
      cells: [
        { summary: '22 ft, no center line.', content: ['22 ft, with no center line and any parking in bays outside it.'] },
        { summary: 'Local streets: 8 to 10 ft lanes.', content: ['FHWA lists 8 to 10 ft lanes as typical of Local streets.', { cite: 4 }, ' It has no separate figure for bus routes. Texas draws two 11 ft lanes and 9 ft of curb parking on an ordinary urban local street.', { cite: 20 }] },
        { summary: '10 ft lanes; 11 ft on bus routes.', content: ['10 ft lanes, with one 11 ft lane each way on bus routes.', { cite: 5 }] },
        { summary: 'City guides: 20 to 22 ft.', content: ['City guide, Minneapolis: on Urban Neighborhood streets, 18 to 20 ft without parking, widened by about 2 ft for regular buses.', { cite: 6 }, ' On Urban Neighborhood Connectors, 10 ft lanes, with parking on one side in its figure.', { cite: 22 }, ' City guide, Edinburgh: 6.5 m (21.3 ft) on a 20 mph network, or 6.0 m (19.7 ft) with fewer than 8 buses an hour.', { cite: 7 }] },
        { summary: '6.50 m (21.3 ft) on important routes; one town allows 6.00 m.', content: ['6.50 m (21.3 ft) on an access street where buses need it.', { cite: 3 }, ' A Dutch transit authority asks for the same so two buses can pass.', { cite: 8 }, ' A town example, Lochem: 6.00 m (19.7 ft) at least on a residential street with a bus route, with 2.00 m (6.6 ft) sidewalks.', { cite: 23 }] },
      ],
    },
    {
      label: 'Traffic and buses',
      cells: [
        { summary: 'Up to 2,000 vehicles a day.', content: ['Up to 2,000 vehicles a day. Above that, or above 8 buses an hour in both directions together, look at the street as a ', { href: '/patterns/collectors/collector-transit/', label: 'Collector Transit' }, '.'] },
        { summary: 'Local streets: 80 to 700 a day in cities.', content: ['80 to 700 vehicles a day is typical of urban Local streets. FHWA uses this to classify roads, not as a limit.', { cite: 4 }] },
        { summary: 'Shared transit street: 1,000 to 1,500 a day.', content: ['For a different type, a one-way street shared by buses and people walking: about 1,000 to 1,500 vehicles a day, with 10 to 12 buses an hour starting to spoil the space.', { cite: 9 }] },
        { summary: 'City guide: under 5,000 a day.', content: ['City guide, Minneapolis: Urban Neighborhood streets typically carry fewer than 1,500 vehicles a day, and very few have buses.', { cite: 6 }, ' Urban Neighborhood Connectors, which often do, typically carry 1,500 to 5,000.', { cite: 22 }] },
        { summary: 'No figure found.', content: [{ note: 'No Dutch traffic or bus limit for access streets was found.' }] },
      ],
    },
    {
      label: 'Slowing features',
      cells: [
        { summary: 'Cushions and long flat tables, not rows of humps.', content: ['Every 200 to 250 ft, but not rows of full-width humps. A narrow roadway comes first, then speed cushions and flat tables with a top of at least 24 ft.'] },
        { summary: 'Slow points at most 300 to 400 ft apart for 25 mph.', content: ['FHWA\'s small-town guide: slow points no more than 300 to 400 ft apart to hold 25 mph. It has no separate advice for bus routes there.', { cite: 10 }] },
        { summary: 'Cushions that buses straddle.', content: ['Speed cushions sized so buses can straddle them,', { cite: 1 }, ' about 7 ft wide with 4 ft gaps.', { cite: 11 }] },
        { summary: 'Transit agency guide: no series of humps.', content: ['Transit agency guide, British Columbia: avoid a series of humps, raised crossings or traffic circles on a bus route. Humps and tables are at most 80 mm (3.1 in) high.', { cite: 12 }] },
        { summary: 'Tables with a top of at least 7.20 m (23.6 ft).', content: ['A transit authority asks for flat tables with a top of at least 7.20 m (23.6 ft) and 2.40 m (7.9 ft) ramps, and only at a stop.', { cite: 8 }] },
      ],
    },
    {
      label: 'Bus stops',
      cells: [
        { summary: 'In the lane, at the curb.', content: ['The bus stops in the travel lane, at the curb. Where there are parking bays, the sidewalk is built out to meet it. An 8 by 5 ft clear space is kept at the front door.'] },
        { summary: 'Clear space of 8 by 5 ft at each accessible door.', content: ['A level space 8 ft deep from the curb and 5 ft along it, at each accessible door.', { cite: 13 }, ' This part is law today.'] },
        { summary: 'In-lane stops; built-out curbs.', content: ['Stops in the lane, with built-out curbs or islands and nearly level boarding.', { cite: 1 }, ' A boarding bulb builds the sidewalk out across the parking lane.', { cite: 21 }, ' The far side of a crossing is preferred.', { cite: 17 }, ' At stop signs, the near side of the corner works.', { cite: 14 }] },
        { summary: 'City guide: 8 by 5 ft, plus 6 ft along the stop.', content: ['City guide, Minneapolis: the same 8 by 5 ft space, and preferably 6 ft clear behind the curb along the whole stop.', { cite: 15 }] },
        { summary: 'City example: in the lane, platform 2.5 m (8.2 ft) wide.', content: ['A city example, Utrecht: a platform 30 m (98 ft) long, 2.5 m (8.2 ft) wide with a shelter, and 18 cm (7.1 in) high.', { cite: 16 }] },
      ],
    },
    {
      label: 'Stop near a crossing without a signal',
      cells: [
        { summary: 'Before it: 59 or 20 ft. Just past it: 20 or 98 ft.', content: ['Before the crossing: 59 ft back where cars can pass the stopped bus. 20 ft where a median blocks passing. 10 ft where the stop is just past a corner with a stop sign. Just past any other crossing: build a refuge island and stop at least 20 ft past it, or 98 ft where an island will not fit.'] },
        { summary: 'No figure found.', content: [{ note: 'No federal distance was found in the accessibility guidelines or sign manual.' }] },
        { summary: '10 ft in the lane; 15 ft for a pull-out.', content: ['10 ft clear of the crosswalk or curb return for a stop in the lane.', { cite: 17 }, ' 15 ft back for a pull-out stop before a crossing.', { cite: 14 }, ' At stop signs, passing in the opposing lane is banned.', { cite: 14 }] },
        { summary: 'Transit agency guide: 18 m (59 ft); 6 m (20 ft) with a median.', content: ['Transit agency guide, British Columbia: at least 18 m (59 ft) before the crossing, or 6 m (20 ft) where a median stops cars from passing. Just past a crossing: 98 ft, or 20 ft with a refuge island.', { cite: 12 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch distance was found in the sources read.' }] },
      ],
    },
  ]
</script>

A Local street with a bus route on it, where the roadway, stops and slowing features are shaped so buses can run without the street losing its 20 mph speed.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Undeveloped and Rural are unlikely pairings, since Local Transit assumes a rider base a low-density area typically cannot support.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
20 mph, the Local default. Buses keep to it too. No study was found of what 20 mph does to bus travel times on Local streets.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['transit', 'pedestrian', 'bicycle', 'vehicle', 'freight'] }]}>
Transit comes first because the bus route is what sets this street apart. That means buses win over parking and car delay, never over safe walking. The order is the Commonway System's own.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column is the answer. The others show what it was built from. The Complete Streets coalition publishes no dimensions, so that column uses city and transit agency guides, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Local Transit design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets with city and transit agency guides, and Dutch practice" />

## Design notes

This page shows what a Local street looks like when it has transit. [Collector Transit](/patterns/collectors/collector-transit/) <IdPill id="COL-CTR-05" /> does the same for a Collector. They are not steps on an upgrade ladder: adding a bus route doesn't turn a Local street into something bigger.

Everything not covered here follows the [Default Local street](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" />: sidewalks, corners, fire access and the 20 mph speed test.

### When to look at Collector Transit

Two numbers help, as secondary guidance: more than 8 buses an hour, counting both directions, or more than 2,000 vehicles a day. The 8 is weak. It is borrowed from an Edinburgh rule about street width, not from a study of when a street changes character.<Citation index={7} />

[Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> is separate. A main street with buses stays a Main Street up to 6,000 vehicles a day.

### Why 22 ft

A bus is about 9.7 ft wide with its mirrors.<Citation index={8} /> Two of them passing take up 19.4 ft, which leaves almost nothing on the Default's 20 ft roadway. At 22 ft they pass slowly with about 2.5 ft to spare. Going wider has a cost, because drivers go faster on wide roadways.<Citation index={3} />

Some agencies want more. BC Transit asks for at least 11.5 ft for a lane beside a curb, or 23 ft for two, and its widest bus is 10.5 ft with mirrors.<Citation index={12} /> Check the size of the buses that will use the street. Where the widest ones often meet each other, 23 ft is allowed, with a written reason.

### Slowing cars without punishing buses

An ordinary hump on a 19 mph street is comfortable for a bus only at about 6 to 9 mph.<Citation index={8} /> So the order is:

1. A narrow roadway, with curb extensions where there is parking.
2. Speed cushions, whose gaps let a bus's wheels pass.
3. Long flat tables with a top of at least 24 ft. Raised crossings are built this way too.

Agencies differ on placement. BC Transit keeps raised features away from the stretch just before and after a stop, for riders' safety.<Citation index={12} /> A Dutch transit authority puts tables at the stop itself, where the bus is already slow.<Citation index={8} /> No study shows that cushions alone hold 20 mph on a bus route, so measure the finished street. See [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" />.

### Stops

**Near a crossing.** A stopped bus can hide people crossing from oncoming drivers. Where the crossing has no signal, the stop keeps its distance:

| Situation | Distance from the crossing |
| --- | --- |
| Before the crossing, and cars can pass the stopped bus | 59 ft<Citation index={12} /> |
| Before the crossing, and a median blocks passing | 20 ft<Citation index={12} /> |
| The stop is just past a corner with a stop sign | 10 ft<Citation index={17} /> |
| Just past any other crossing, with a refuge island (first choice) | 20 ft<Citation index={12} /> |
| Just past any other crossing, where an island won't fit | 98 ft<Citation index={12} /> |

All but the 10 ft come from one agency, in British Columbia, and no second source was found. A median or refuge island is recommended wherever it fits, since it stops drivers from passing. Minneapolis asks designers to consider one at any stop in a street's only lane.<Citation index={18} />

**Spacing.** Stops are about 800 to 1,000 ft apart, the usual range for local buses.<Citation index={19} /><Citation index={12} /> A stop can sit outside that range where hills, a hospital, a school or many older or disabled riders call for it, or where there is no safe way to cross. Those exceptions are the Commonway System's own.

**Platform and shelter.** Bikes share this roadway, so a stop needs no island with a bike lane behind it. For the height of the curb, see [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" />. For shelters and seats, see [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" />.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, roadway width and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Collector Transit](/patterns/collectors/collector-transit/) <IdPill id="COL-CTR-05" /> (what a Collector looks like with transit)
- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (buses or trains in their own lanes)
- [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> (a shopping street, with or without buses)
- [Bicycle Boulevard / Neighborhood Greenway](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> (a parallel street suits a main bike route better than a busy bus street)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Parking-lane reallocation](/retrofits/corridor/parking-lane-reallocation/) <IdPill id="RFT-CDR-05" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Enhanced Neighborhood Transit Street."](https://nacto.org/publication/transit-street-design-guide/transit-streets/two-way-streets/enhanced-neighborhood-transit-street/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Design Speed" (city guide).](https://sdg.minneapolismn.gov/design-guidance-roadways-design-speed.html)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF pages 12 to 20, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [FHWA, *Highway Functional Classification: Concepts, Criteria and Procedures*, 2023 Edition, Table 3-6 (PDF page 29).](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Lane Width."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Urban Neighborhood" (city guide).](https://sdg.minneapolismn.gov/street-types-urban-neighborhood.html)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [City of Edinburgh Council, *Edinburgh Street Design Guidance*, factsheet PT1, "Designing for Public Transport: Bus Routes" (2019), PDF page 4 (city guide).](https://www.edinburgh.gov.uk/downloads/file/24984/pt-1---designing-for-public-transport)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [OV-bureau Groningen Drenthe (public transit authority), *Goed OV is tweerichtingsverkeer*, version 1.1 (2026), PDF pages 18 (bus and road width) and 32 (humps and tables), in Dutch.](https://ovbureau.nl/wp-content/uploads/2026/06/Hankdboek-Goed-OV-is-tweerichtingsverkeer-V1.1-juni-2026.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Shared Transit Street."](https://nacto.org/publication/transit-street-design-guide/transit-streets/one-way-streets/shared-transit-street/)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), PDF page 99, "Speed Management."](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Vehicle Speed and Volume Management."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/vehicle-speed-and-volume-management/)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [BC Transit (British Columbia, Canada), *On-Street Infrastructure Design Guide* (2026), PDF pages 16 (lane width), 20 to 21 (slowing features), 29 (stop spacing) and 34 (distance to crosswalks).](https://www.bctransit.com/wp-content/uploads/2026/08/BC-Transit-Infrastructure-Design-Guide-2026.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R309.1, "Transit Stops."](https://www.access-board.gov/prowag/complete.html)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Stop Placement & Intersection Configuration."](https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/stop-placement-intersection-configuration/)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Regular-Route Bus Stops" (city guide).](https://sdg.minneapolismn.gov/design-guidance-transit-stops-local-bus-stops.html)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF page 36, bus stop dimensions, in Dutch.](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Platform Length: In-Lane Stops."](https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/platform-length-in-lane-stops/)
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "In-Lane Bus Stops" (city guide).](https://sdg.minneapolismn.gov/design-guidance-roadways-lane-bus-stops.html)
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "From Stops to Stations."](https://nacto.org/publication/transit-street-design-guide/transit-system-strategies/network-strategies/from-stops-to-stations/)
20. <span id="ref-20"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 5.1 and Table 5-1, urban local streets.](https://www.txdot.gov/manuals/des/rdw/chapter-5--local-roads--4r-/5-1-design-considerations.html)
21. <span id="ref-21"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Boarding Bulb Stop."](https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-configurations/boarding-bulb-stop/)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Urban Neighborhood Connector" (city guide).](https://sdg.minneapolismn.gov/street-types-urban-neighborhood-connector.html)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [Gemeente Lochem, *Dwarsprofielen*, Koedijk project, page 1, undated (in Dutch).](https://lochem.nl/fileadmin/internet-doc/Wonen-Leven-Vervoer/Verkeer-vervoertuigen-en-wegen/koedijk/Koedijk_-_CROW_dwarsprofielen.pdf)
