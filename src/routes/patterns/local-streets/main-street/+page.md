---
title: Main Street
description: A two-lane, 20 mph shopping street in a town or neighborhood center, where people walking, meeting and shopping come first and driving through comes last.
patternId: LOC-MST-05
status: recommended
date: 2026-08-29
image: /patterns/loc-mst-05-main-street.png
llms: A two-lane, 20 mph shopping street in a town or neighborhood center, where people walking, meeting and shopping come first and driving through comes last. It carries up to 6,000 vehicles a day, with protected bike lanes required above 2,000.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/loc-mst-05'

  const guidanceRows = [
    {
      label: 'Speed',
      cells: [
        { summary: '20 mph, designed and posted.', content: ['20 mph, designed and posted. The finished street is measured: 85 of 100 drivers at or under 20 mph.'] },
        { summary: 'FHWA guide: 25 mph.', content: ['FHWA\'s small-town guide repeats a 25 mph target for walkable main streets.', { cite: 2 }, ' A guide shared by New Jersey and Pennsylvania calls 25 mph optimal on a main street and 30 mph acceptable.', { cite: 3 }] },
        { summary: '20 mph on two-lane downtown streets.', content: ['20 mph for two-lane, two-way downtown streets.', { cite: 1 }] },
        { summary: 'City guide: 25 mph.', content: ['City guide, Minneapolis: 25 mph design speed on its commercial streets, which are mostly minor arterials.', { cite: 4 }] },
        { summary: '30 km/h (19 mph).', content: ['30 km/h (19 mph), on quiet access streets and on the newer type for busier streets with shops.', { cite: 5 }] },
      ],
    },
    {
      label: 'Traffic volume (vehicles per day)',
      cells: [
        { summary: 'Up to 6,000, never more.', content: ['Up to 6,000, never more. Above 2,000, protected bike lanes are required. Every other Local street stops at 2,000 or less.'] },
        { summary: 'State guide: 5,000 to 25,000.', content: ['The New Jersey and Pennsylvania guide treats a main street as a layer on a bigger road, of types that carry 5,000 to 25,000.', { cite: 3 }, ' FHWA lists 80 to 700 as typical of urban Local streets, for classifying roads, not as a limit.', { cite: 6 }] },
        { summary: 'Under 6,000 is typical of a two-lane minor street.', content: ['Fewer than 6,000 is a typical trait of a two-lane minor street.', { cite: 1 }] },
        { summary: 'City guide: 4,000 to 15,000.', content: ['City guide, Minneapolis: typically 4,000 to 15,000 on its mixed-use streets. That describes existing streets, not a target.', { cite: 7 }] },
        { summary: 'Up to 6,000 with narrow bike-lane layouts.', content: ['On the busier 30 km/h type, up to 6,000 with bike lanes and a narrow center strip.', { cite: 5 }, { note: ' No national figure for quiet access streets was found.' }] },
      ],
    },
    {
      label: 'Roadway',
      cells: [
        { summary: 'Two lanes, 20 ft curb to curb; 22 ft with buses.', content: ['One lane each way, 20 ft curb to curb, with parking in bays outside it. 22 ft where a bus route runs.'] },
        { summary: 'FHWA guide: two lanes of 10 to 11 ft.', content: ['FHWA\'s small-town guide: two through lanes of 10 to 11 ft.', { cite: 2 }, ' New Jersey and Pennsylvania: 10 to 12 ft, and preferably no more than two lanes.', { cite: 3 }] },
        { summary: '10 ft lanes.', content: ['10 ft lanes suit urban streets. One 11 ft lane each way on truck and bus routes, and nothing wider.', { cite: 8 }, ' Its Neighborhood Main Street drawing has 64 ft of roadway in a 94 ft right of way.', { cite: 15 }] },
        { summary: 'City guide: one 10 ft lane each way.', content: ['City guide, Minneapolis: generally one lane each way, 10 ft wide. One 11 ft lane each way may be considered where buses or heavy trucks are frequent. Its figure for the type draws 11 ft lanes in an 80 ft right of way.', { cite: 4 }] },
        { summary: '5.80 m (19 ft); 6.50 m (21.3 ft) with buses.', content: ['5.80 m (19.0 ft) for the whole roadway of an access street, and 6.50 m (21.3 ft) where buses need it.', { cite: 5 }, ' A built village street with shops, Dorpsstraat in Oud Gastel, has a 5.00 m (16.4 ft) brick roadway.', { cite: 23 }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'Shared up to 2,000; protected lanes above.', content: ['Bikes share the roadway up to 2,000 vehicles a day. From 2,000 to 6,000, a 7 ft one-way protected bike lane on each side is required. A parallel bike route does not replace it.'] },
        { summary: 'FHWA guide: bike lanes of 5 to 6 ft at least.', content: ['FHWA\'s small-town guide: a bike facility at least 5 to 6 ft wide.', { cite: 2 }, ' New Jersey and Pennsylvania: a 14 ft lane is considered on a bike route without a bike lane.', { cite: 3 }, { note: ' The 14 ft lane runs against the narrow roadway used here.' }] },
        { summary: 'Shared up to 2,000; protected above 6,000.', content: ['Sharing is workable up to 2,000 vehicles a day at 20 mph or less. Protected lanes are the only all-ages choice above 6,000 a day, above 25 mph, or where curb demand is high.', { cite: 9 }] },
        { summary: 'City guide: protected lanes at sidewalk level.', content: ['City guide, Minneapolis: protected bike lanes at sidewalk level when a commercial street on the bike network is rebuilt. Its figure draws them 5 ft wide.', { cite: 4 }] },
        { summary: 'Shared when quiet; bike lanes when busier.', content: ['No bike lanes on a 30 km/h access street. Bike lanes or an existing separate track on the busier type.', { cite: 5 }] },
      ],
    },
    {
      label: 'Clear walking space',
      cells: [
        { summary: '8 ft at least, 10 ft preferred, on both sides.', content: ['8 ft at least and 10 ft preferred on each side, free of trees, poles and tables. Café seating goes outside it.'] },
        { summary: '4 ft floor. FHWA guide: 6 ft at least.', content: ['4 ft is the federal accessibility floor.', { cite: 10 }, ' FHWA\'s small-town guide gives 6 ft as the least for a main street.', { cite: 2 }, ' The New Jersey and Pennsylvania guide gives 6 to 14 ft for main streets, with a 4 to 6 ft strip for trees and lights and 2 ft beside the buildings.', { cite: 3 }] },
        { summary: '8 to 12 ft.', content: ['8 to 12 ft in downtown and commercial areas.', { cite: 11 }] },
        { summary: 'City guides: 8 ft.', content: ['City guide, Portland: 8 ft on its main streets, enough for three people side by side.', { cite: 12 }, ' City guide, Boston: 8 ft preferred and 5 ft at least on neighborhood main streets.', { cite: 13 }, ' City guide, Minneapolis: 11 ft sidewalks in its figure, at least 2 ft of that along the buildings.', { cite: 4 }] },
        { summary: 'City example: 2.0 m (6.6 ft).', content: ['A city example, Maastricht: 2.0 m (6.6 ft) as the citywide standard. It is not a figure for shopping streets.', { cite: 14 }, ' Dorpsstraat in Oud Gastel has sidewalks of 1.58 m (5.2 ft) and 3.04 m (10.0 ft).', { cite: 23 }] },
      ],
    },
    {
      label: 'Crossings',
      cells: [
        { summary: 'No more than 300, 400 or 600 ft apart, by place.', content: ['At most 300 ft apart in Urban and Core places, 400 ft in Compact, and 600 ft in Suburban near stops, shops, schools and parks. These numbers are the Commonway System\'s own judgment.'] },
        { summary: 'No spacing number found.', content: [{ note: 'No federal or state spacing figure was found.' }] },
        { summary: 'Frequent crossings, no distance.', content: ['Asks for frequent crossings on a main street, without a distance.', { cite: 15 }] },
        { summary: 'Frequent and safe, no distance.', content: ['The coalition lists frequent and safe crossings, including median islands, without a distance.', { cite: 16 }] },
        { summary: 'Cross anywhere on a quiet street.', content: ['People may cross anywhere on an access street, with no marked crossing needed. On the busier type, the design draws people to marked crossings.', { cite: 5 }] },
      ],
    },
    {
      label: 'Parking',
      cells: [
        { summary: 'Parallel, short-stay, in 8 ft bays.', content: ['Parallel, short-stay, in 8 ft bays on one or both sides up to 2,000 vehicles a day. None by default above that. Back-in angled is discouraged and nose-in angled is highly discouraged.'] },
        { summary: 'State guide: parallel or angled, both sides.', content: ['Parallel bays of 7 to 8 ft or angled bays of 13 to 19 ft, on both sides in traditional business districts.', { cite: 3 }, ' Where parking is marked or metered, federal guidelines call for 1 accessible space in every 25, up to 100 spaces.', { cite: 10 }] },
        { summary: '7 to 9 ft parking lanes.', content: ['Parking lanes of 7 to 9 ft in general,', { cite: 8 }, ' and loading zones near the corners.', { cite: 15 }] },
        { summary: 'City guide: 8 ft.', content: ['City guide, Minneapolis: 8 ft, for parking or for loading, drop-off, bike corrals and cafés.', { cite: 4 }, ' City guide, Denver: most commercial loading zones are about 40 ft long.', { cite: 24 }] },
        { summary: 'Off the roadway: parallel or back-in angled.', content: ['On the busier 30 km/h type, no parking on the roadway. Beside it, parallel or back-in angled parking is preferred over nose-in or square-on.', { cite: 5 }] },
      ],
    },
  ]
</script>

A two-lane, 20 mph shopping street in a town or neighborhood center, where people walking, meeting and shopping come first and driving through comes last.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Rural, Suburban, and Core are edge cases: a small-town pattern at Rural, less common at Suburban, and tapering at Core where retail frontage folds into larger mixed-use blocks. Undeveloped is an unlikely pairing.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
20 mph, the Local default. NACTO recommends the same for two-lane downtown streets.<Citation index={1} />

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'transit', 'bicycle', 'vehicle', 'freight'] }]}>
Transit comes ahead of bicycles here because buses bring many people to a main street. This is the Commonway System's own judgment; no source settles the order.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column is the answer. The others show what it was built from. The Complete Streets coalition publishes no dimensions, so that column adds city guides, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Main Street design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets with city guides, and Dutch practice" />

## Design notes

Main Street starts from the [Default Local street](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> and keeps its slowing features every 200 to 250 ft, its speed test and its fire access. It adds wider sidewalks, closer crossings and a plan for the curb. No crash study of a low-traffic main street built this way was found.

### Traffic

Main Street is the one Local street allowed more than 2,000 vehicles a day, because a busy center draws trips of its own. The limit is 6,000. Above that, move through traffic to another street or plan a [Downtown Thoroughfare](/patterns/collectors/downtown-thoroughfare/) <IdPill id="COL-DTH-07" />, which is also 20 mph but has a job in the wider network. Between 1,500 and 2,000, the job decides too: a street meant for through trips is a Collector.

### Highways on main streets

A main street should not be a highway. Routing a US or state highway along one is discouraged. Where a highway already runs there, the town is encouraged to find a way out of that setup, such as moving the route to another road. This is the Commonway System's position, and it is stricter than common practice: the New Jersey and Pennsylvania guide expects main streets on much busier roads.<Citation index={3} />

### Sidewalk

| Part, on each side | Width |
| --- | --- |
| Clear walking space | 8 ft at least, 10 ft preferred |
| Furnishing zone, for trees, lights and racks | 6 ft<Citation index={13} /> |
| Space along the buildings | 2 ft, or 6 ft with café tables<Citation index={13} /> |
| Parking or loading bay, where used | 8 ft<Citation index={4} /> |
| Protected bike lane, above 2,000 vehicles a day | 7 ft |

Where an existing main street can't fit 8 ft, take the space from parking or wide travel lanes first. Portland allows café seating only on sidewalks at least 8 ft wide, and keeps 6 to 8 ft clear beside it.<Citation index={12} />

The street keeps its curbs. A block that hosts regular events can be built without them as a [Festival Street](/patterns/local-streets/festival-street/) <IdPill id="LOC-FES-08" />.

### Curb space

Bus stops, accessible spaces, drop-off and loading come first, and general parking gets what is left:

- **Up to 2,000 vehicles a day:** short-stay parking on one or both sides.
- **2,000 to 6,000:** none by default. One side only, where it still fits after the bike lanes and sidewalks.

Deliveries are short and frequent. In downtown Seattle, 54% of commercial vehicles stopped for 15 minutes or less, and about 40% stopped somewhere they weren't allowed to.<Citation index={17} /> No car parks within 20 ft of a crossing; see [Curb Extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" />.

### Angled parking

Parking is parallel by default.

- **Nose-in angled** is highly discouraged. Drivers back out into traffic with a poor view.<Citation index={3} /> In one study, urban streets changed from parallel to angled parking had about twice as many crashes (2.11 times).<Citation index={18} /> In the other direction, changing angled to parallel is estimated to cut crashes by 35%.<Citation index={19} />
- **Back-in angled** is discouraged, and used only where it already exists or replaces nose-in. It gives drivers a better view of people biking,<Citation index={20} /> and Dutch guidance accepts it.<Citation index={5} /> No crash study of back-in parking was found.

Angled parking also needs room. At 45 degrees, the lane behind it has to be at least 12 ft 8 in wide.<Citation index={3} />

### Crossings

Every crossing suits the street's lanes, traffic and speed; see [Midblock Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" />. With two lanes and 20 mph, most can be raised. In a Rural center there is no spacing number: crossings go at bus stops, trails and the village center.

### What it does for shops

The studies are mostly reassuring. Across 23 US and Canadian studies, better walking and biking space generally had positive or no significant effects on nearby shops and restaurants, even where parking or travel lanes were removed, though businesses that depend on drivers may lose.<Citation index={21} /> A study of 14 corridors in six US cities found restaurants gained most, and shops had mixed results on three corridors.<Citation index={22} /> Both are mainly about bike and walking projects on busier streets. No study was found that isolates a wider sidewalk.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, any bike lanes and its speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Downtown Thoroughfare](/patterns/collectors/downtown-thoroughfare/) <IdPill id="COL-DTH-07" /> (the Collector for a downtown street with through traffic)
- [Local Transit](/patterns/local-streets/local-transit/) <IdPill id="LOC-LTR-10" /> (how buses fit on a Local street)
- [Festival Street](/patterns/local-streets/festival-street/) <IdPill id="LOC-FES-08" /> (a block built to close for events)
- [Pedestrian Street](/patterns/local-streets/pedestrian-plaza/) <IdPill id="LOC-PED-09" /> (a shopping street without cars)
- [Plaza / Parklet](/patterns/facilities/plaza-parklet/) <IdPill id="FAC-PLZ-07" /> (seating, and where parklets are allowed)
- [Stroad (Commercial Arterial)](/patterns/arterials/stroad/) <IdPill id="ART-STD-05" /> (the contrast: shops along a fast, wide road)
- [Loading Zone](/patterns/facilities/loading-zone/) <IdPill id="FAC-LDZ-16" /> (where deliveries stop)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [One-way to two-way conversion](/retrofits/corridor/one-way-to-two-way-conversion/) <IdPill id="RFT-CDR-04" />
- [Parking-lane reallocation](/retrofits/corridor/parking-lane-reallocation/) <IdPill id="RFT-CDR-05" /> (space for wider sidewalks or bike lanes)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *City Limits: Setting Safe Speed Limits on Urban Streets* (Summer 2020), minor and major street speeds (pages 49 to 50).](https://nacto.org/wp-content/uploads/NACTO_CityLimits_SinglePages-1.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), PDF page 110, giving the figures of the ITE *Walkable Urban Thoroughfares* guide (2010) for main streets.](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [New Jersey DOT and Pennsylvania DOT, *Smart Transportation Guidebook* (March 2008), PDF pages 34 (main streets and Table 5.1), 41 (parking and bike lanes), 46 (main street dimensions) and 53 to 54 (angled parking).](https://nj.gov/transportation/community/mobility/pdf/smarttransportationguidebook2008.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Mixed Use Commercial Connector" (city guide).](https://sdg.minneapolismn.gov/street-types-mixed-use-commercial-connector.html)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF pages 12 to 20, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [FHWA, *Highway Functional Classification: Concepts, Criteria and Procedures*, 2023 Edition, Table 3-6 (PDF page 29).](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Mixed Use Community Connector" (city guide).](https://sdg.minneapolismn.gov/street-types-mixed-use-community-connector.html)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Lane Width."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Designing Bikeways for All Ages and Abilities."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R302.2 (sidewalk width) and R211 (accessible parking spaces).](https://www.access-board.gov/prowag/complete.html)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Sidewalk Zones."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-zones/)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [Portland Bureau of Transportation, *Portland Pedestrian Design Guide* (2022), pages 10 and 24 (city guide).](https://www.portland.gov/transportation/engineering/documents/portland-pedestrian-design-guide/download)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [City of Boston, *Complete Streets Guidelines* (2013), "Preferred and Minimum Widths for Sidewalk Zones" (city guide).](https://www.boston.gov/sites/default/files/file/2020/09/Preferred%20and%20Minimum%20Widths%20for%20Sidewalk%20Zones.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="legal" /> [Gemeente Maastricht, *Handboek Openbare Ruimte* (adopted July 2021), sidewalk widths (in Dutch).](https://repository.officiele-overheidspublicaties.nl/CVDR/CVDR661220/1/html/CVDR661220_1.html)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Neighborhood Main Street."](https://nacto.org/publication/urban-street-design-guide/streets/neighborhood-main-street/)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [Smart Growth America, National Complete Streets Coalition, "About" page, typical Complete Street elements.](https://www.smartgrowthamerica.org/programs-and-coalitions/national-complete-streets-coalition/about/)
17. <span id="ref-17"></span><EvidenceChip tier="evidence" /> [G. Girón-Valderrama, J. Machado-León and A. Goodchild, "Commercial Vehicle Parking in Downtown Seattle: Insights on the Battle for the Curb," *Transportation Research Record* (2019), pages 6 to 7.](https://urbanfreightlab.com/wp-content/uploads/2023/04/Commercial-Vehicle-Parking-in-Downtown-Seattle-Insights-on-the-Battle-for-the-Curb.pdf)
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [P. Box (2002), parallel parking changed to angled on urban minor arterials, as recorded in FHWA's CMF Clearinghouse, study 5.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=5) The study itself was not read.
19. <span id="ref-19"></span><EvidenceChip tier="evidence" /> [Iowa Local Technical Assistance Program, "Question 5" (2024), page 2, reporting Elvik and Vaa (2004) and Bonneson et al. (2005) on angled parking.](https://prosper.intrans.iastate.edu/wp-content/uploads/2024/10/Question-5.pdf) The original studies were not read.
20. <span id="ref-20"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9B.10, "Back-In Parking Sign."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
21. <span id="ref-21"></span><EvidenceChip tier="evidence" /> [J. Volker and S. Handy, "Economic impacts on local businesses of investments in bicycle and pedestrian infrastructure: a review of the evidence," *Transport Reviews* 41(4) (2021), pages 401 to 431.](https://doi.org/10.1080/01441647.2021.1912849) Only the abstract was read.
22. <span id="ref-22"></span><EvidenceChip tier="evidence" /> [Portland State University, Bennett Midland and PeopleForBikes, *Economic Impacts of Street Improvements*, summary report, page 2.](https://www.minneapolismn.gov/media/-www-content-assets/documents/Economic-Impacts-of-Street-Improvements---Summary-report.pdf) PeopleForBikes is a bicycling group.
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [Gemeente Halderberge, drawing 20045110-VH-6, Dorpsstraat and Julianastraat, Oud Gastel, final version June 28, 2021, sheet 6, cross-section G (in Dutch).](https://repository.officiele-overheidspublicaties.nl/externebijlagen/exb-2021-72030/currentItem)
24. <span id="ref-24"></span><EvidenceChip tier="precedent" /> [City and County of Denver, Department of Transportation and Infrastructure, commercial loading design considerations, page 28 (city guide).](https://denvergov.org/files/assets/public/v/2/doti/documents/programsservices/parking/commercial-loading-design-considerations.pdf)
