---
title: Frontage / Service Road
description: A calm 20 mph access lane beside a faster road, so homes and shops are reached from here and not from the fast lanes.
patternId: LOC-FSR-04
status: recommended
date: 2026-08-29
image: /patterns/loc-fsr-04-frontage-service-road-2.png
llms: A calm 20 mph access lane beside a faster road, so homes and shops are reached from here and not from the fast lanes. It runs one-way for cars and both ways for bikes.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/loc-fsr-04'

  const guidanceRows = [
    {
      label: 'What the road is',
      cells: [
        { summary: 'A Local street at 20 mph.', content: ['A Local street at 20 mph, for reaching the homes and shops along it. Not a through route, and no freeway ramps.'] },
        { summary: 'State example: a bigger, faster road.', content: ['Texas: frontage roads beside freeways are designed as collectors.', { cite: 1 }] },
        { summary: 'A calmed side lane.', content: ['As the side lanes of a boulevard: slowing features, walking-scale lights and trees.', { cite: 2 }] },
        { summary: 'City guide: a side lane for local traffic.', content: ['City guide, San Francisco: the side lanes of a multi-way boulevard, for local traffic.', { cite: 3 }] },
        { summary: 'A 30 km/h (19 mph) access street.', content: ['A parallel road beside a faster one can run as a 30 km/h (19 mph) access street.', { cite: 4 }] },
      ],
    },
    {
      label: 'Direction for cars',
      cells: [
        { summary: 'One-way, with the traffic beside it.', content: ['One-way, in the direction of the traffic beside it. Two-way only in sparse rural places.'] },
        { summary: 'State example: one-way; two-way only in rural areas.', content: ['Texas: new ones are one-way unless approved. Two-way fits only rural areas with little development, few connecting roads and more than 2 miles between places to cross.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['Its boulevard page sets no direction.', { cite: 2 }] },
        { summary: 'City guide drawing: one-way.', content: ['City guide, Raleigh: its multi-way boulevard drawing shows the side lane one-way.', { cite: 19 }] },
        { summary: 'Not specified.', content: ['The Dutch guide read sets no direction for parallel roads.', { cite: 4 }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'Both ways. Share the lane; protected if busy.', content: ['Both ways. Up to 1,000 vehicles a day, and where drivers really go 20 mph, bikes going against the cars share the lane, with signs at every corner and driveway. A busier or faster road gives them a 7 ft protected lane.'] },
        { summary: 'Not specified.', content: ['Texas: its frontage road section gives no bike design for a calm one.', { cite: 1 }, ' The federal manual covers riding against one-way traffic only in a marked or separated bike lane.', { cite: 24 }] },
        { summary: 'Shared only when slow and quiet.', content: ['Bikes share a lane only at 20 mph or less and about 500 to 2,000 vehicles a day.', { cite: 5 }] },
        { summary: 'Not researched.', content: [{ note: 'No city rule for biking in side lanes was rechecked.' }] },
        { summary: 'A parallel road is one place for bikes.', content: ['Beside a 50 km/h (31 mph) road, a parallel road is one of the places for people biking.', { cite: 4 }] },
      ],
    },
    {
      label: 'Distance from the main intersection',
      cells: [
        { summary: '300 ft; 130 ft at the least.', content: ['300 ft from the main road\'s intersection, and 130 ft at the least. Where that doesn\'t fit, close that end to cars or allow right turns only.'] },
        { summary: 'State example: 300 ft and 130 ft, at freeway ramps.', content: ['Washington State, at freeway ramps: no driveways for 300 ft along the crossroad, or for 130 ft around a parallel road\'s corner that is within 350 ft of a ramp.', { cite: 6 }] },
        { summary: 'No distance; the corner is the weak point.', content: ['No distance given. Side lanes are generally stop controlled, and where traffic leaves no gaps, turns are forced or signals added.', { cite: 2 }] },
        { summary: 'Not researched.', content: [{ note: 'No city distance was found.' }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch distance was found.' }] },
      ],
    },
    {
      label: 'Fire access',
      cells: [
        { summary: '14 ft clear, with written agreement.', content: ['14 ft clear, which may include a median trucks can drive onto, with the fire department\'s written agreement.'] },
        { summary: 'Model code: 20 ft.', content: ['The model fire code asks for at least 20 ft.', { cite: 7 }] },
        { summary: 'Not specified.', content: ['No clear width given for side lanes.', { cite: 2 }] },
        { summary: 'City guide: 14 ft clear.', content: ['City guide, San Francisco: 14 ft clear in the side lane, which may include a sloped curb and a median that can be driven on.', { cite: 3 }] },
        { summary: 'City example: 3.25 m plus clearance.', content: ['A city example, Utrecht, for emergency routes: 3.25 m (10.7 ft) of roadway with 0.5 m (1.6 ft) clear on each side.', { cite: 8 }] },
      ],
    },
    {
      label: 'Driveways',
      cells: [
        { summary: 'Allowed here, not on the main road.', content: ['Allowed, with the sidewalk flat across each one. They belong here so that the main road has none.'] },
        { summary: 'State example: 200 ft apart at 30 mph or less.', content: ['Texas: at least 200 ft apart at 30 mph or less, rising with speed, and none close to a ramp.', { cite: 9 }] },
        { summary: 'Not specified.', content: ['No driveway rule for side lanes.', { cite: 2 }] },
        { summary: 'Not researched.', content: [{ note: 'No city rule for side lanes was rechecked.' }] },
        { summary: 'Allowed on access streets.', content: ['Driveways are allowed on access streets.', { cite: 4 }] },
      ],
    },
    {
      label: 'Widths in the drawing',
      cells: [
        { summary: '8 ft sidewalk, 10 ft lane, 4 ft drivable edge, 6 ft planting.', content: ['An 8 ft sidewalk, for an Urban place. One 10 ft lane and a 4 ft edge fire trucks can drive onto, then a 6 ft planted strip. Together they make the 10 ft side median San Francisco prefers.', { cite: 3 }] },
        { summary: 'State examples: 11 ft lane, 26 ft apart.', content: ['Texas collector values: an 11 ft lane and a 6 ft sidewalk in a 15 ft border,', { cite: 11 }, ' with 10 ft curb parking.', { cite: 12 }, ' California: at least 26 ft from the frontage lane to the main road\'s lanes.', { cite: 13 }] },
        { summary: 'No frontage road widths; general parts.', content: ['No widths for the side lanes.', { cite: 2 }, ' Its general urban figures: 10 ft lanes and 7 to 9 ft parking.', { cite: 14 }] },
        { summary: 'City guide: 11 ft lane, 11 ft median.', content: ['City guide, Raleigh, a multi-way boulevard: 10 ft sidewalk, 6 ft planting, 8.5 ft parking, 11 ft side lane and 11 ft side median.', { cite: 19 }] },
        { summary: 'One two-way example: 16.4 ft.', content: ['Beside the N226 at Maarsbergen: a 1.50 m (4.9 ft) sidewalk and a two-way brick road 5.00 m (16.4 ft) wide.', { cite: 20 }, ' Utrecht asks for at least 3.00 m (9.8 ft) for a green strip with trees.', { cite: 21 }] },
      ],
    },
  ]
</script>

A calm access lane beside a faster road, so homes and shops are reached from here and not from the fast lanes.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

The Overview illustration is based on a [photo by Violette79](https://commons.wikimedia.org/wiki/File:2011-05-05_Ocean_Pkwy_005_%285691009729%29.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Undeveloped and Core are edge cases.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
20 mph, designed and posted, as on the Local default, however fast the road beside it is.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight'] }]}>
Follows the normal Local order.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

This table covers only what differs from [Default (Standard Local Street)](/patterns/local-streets/default/). The Texas rules are for frontage roads beside freeways, which are bigger and faster than this pattern. The Complete Streets coalition publishes no dimensions, so that column uses city guides, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Frontage / Service Road design guidance by source, from the Commonway System answer through state examples, NACTO, city guides, and Dutch practice" />

## Design notes

An Arterial works better without driveways, and this street is where they go instead. It is not the fast road with ramps that often runs beside an American freeway, even though both are called frontage roads.

Because it is one-way for cars, it can look like a place to speed. The [Default](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> slowing features apply, and so does its speed test.

### Direction

- **Cars** go one way, the same way as the traffic beside them. Two-way is only for sparse rural places.
- **Bikes** go both ways, so nobody has to cross the big road to ride back. [Riding against the cars](#riding-against-the-cars) says how.

In Texas, making four two-way frontage roads one-way went with 57% fewer injury crashes between intersections, compared with similar roads.<Citation index={10} /> Those were fast roads beside freeways, so the size of the drop may not carry over to a 20 mph lane.

### Riding against the cars

Which design to use depends on how busy and how fast the road is:

- **Up to 1,000 vehicles a day, with drivers really going 20 mph:** people share the lane. Signs at every corner and driveway tell drivers that bikes come from both directions.
- **Busier or faster:** a 7 ft protected lane for riding against the cars, on the side away from the parked cars. Never a painted one.

Sharing the lane this way is not a standard US design. The federal manual describes riding against one-way traffic only in a marked or separated lane,<Citation index={24} /> so it needs state and city approval. The UK's national guidance allows it with signs alone on quiet, slow streets, and says it has worked even on narrow streets with parked cars.<Citation index={23} /> The 1,000 is the Commonway System's own choice.

### The sidewalk

This is the Arterial's sidewalk on the side with the buildings, so it follows the [Arterial](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> widths, kept clear of trees, poles and tables: 6 ft in Suburban and Compact places, 8 ft in Urban, and 10 ft in Core, or 12 ft where crowded.

### The corner

The weak point is where this street's corner sits too close to the main road's intersection, and turning drivers have two sets of traffic to watch at once.

- Keep the corner 300 ft from the main intersection, and never less than 130 ft. Both numbers are borrowed from Washington State's rule for freeway ramps,<Citation index={6} /> because no rule for calm streets was found.
- Where that doesn't fit, close that end to cars, or allow right turns only. Walking and biking carry on through.

### Fire access

Keep 14 ft clear for fire trucks. That can include a median they can drive onto, as San Francisco allows.<Citation index={3} /> The fire department has to agree in writing.

### When it is part of a Boulevard

Side lanes inside one street belong to [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" />, which has its own rule for corners: the lanes rejoin the main road before each intersection.

On a bridge, or where it passes under a rail viaduct, this pattern's sidewalks, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (the baseline for everything not covered here)
- [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" /> (the same idea built into one street, with side lanes and medians)
- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (the Arterial this street keeps free of driveways)
- [Stroad (Commercial Arterial)](/patterns/arterials/stroad/) <IdPill id="ART-STD-05" /> (the Avoid pattern that results when driveways open straight onto the fast road)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Texas DOT, *Roadway Design Manual*, Section 8.1.18, "Frontage Roads."](https://www.txdot.gov/manuals/des/rdw/chapter-8--freeways--4r-/8-1-design-considerations/8-1-18-frontage-roads.html)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Boulevard."](https://nacto.org/publication/urban-street-design-guide/streets/boulevard/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of San Francisco, *Better Streets Plan*, "Multi-way Boulevards" (city guide, archived).](https://sfbetterstreets.org/design-guidelines/street-types/multi-way-boulevards/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF pages 12 and 15, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Designing Bikeways for All Ages and Abilities."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Washington Administrative Code 468-58-080, access control at freeway ramps.](https://app.leg.wa.gov/WAC/default.aspx?cite=468-58-080)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [2021 Seattle Fire Code, Appendix D, page D-1, which reprints the model International Fire Code's note on its 20 ft minimum.](https://seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf) The model code's own Section 503 was not read.
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF page 47, emergency routes (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [Texas DOT, *Access Management Manual*, Table 2-1, "Frontage Roads."](https://www.txdot.gov/manuals/des/acm/chapter-2--access-management-standards/section-3--number--location--and-spacing-of-access/frontage-roads.html)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Texas Transportation Institute, *Safety and Economic Impacts of Converting Two-Way Frontage Roads to One-Way*, report 0-5856-1, Table 4-2.](https://library.ctr.utexas.edu/hostedPDFs/tti/0-5856-1.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [Texas DOT, *Roadway Design Manual*, Section 6.1.2, "Target Design Values."](https://www.txdot.gov/manuals/des/rdw/chapter-6--collectors--4r-/6-1-design-considerations/6-1-2-target-design-values.html)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [Texas DOT, *Roadway Design Manual*, Section 4.10, "Cross Sectional Elements."](https://www.txdot.gov/manuals/des/rdw/chapter-4--basic-design-criteria/4-10-cross-sectional-elements.html)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [Caltrans, *Highway Design Manual*, Chapter 300 (July 2020), Topic 310, "Frontage Roads."](https://dot.ca.gov/-/media/dot-media/programs/design/documents/chp0300-a11y.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Lane Width."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Sidewalk Design."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-design/)
16. <span id="ref-16"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 210, "Arterials and Collectors" (January 2026): Tables 210.2.1, 210.3.1 and 210.7.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm210arterialscollectors.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 222, "Pedestrian Facilities" (January 2026), Table 222.2.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm222peds.pdf)
18. <span id="ref-18"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 223, "Bicycle Facilities" (January 2026), Section 223.2.1.1, page 3.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm223bikes.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [City of Raleigh, Unified Development Ordinance, Section 8.5.6, "Multi-Way Boulevard, Parallel Parking" (city code).](https://udo.raleighnc.gov/sec-856-major-streets)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [ProRail and Provincie Utrecht, *Spoorkruising Maarsbergen*, cross-sections of the N226 (February 2024), profile A-A, in Dutch.](https://www.provincie-utrecht.nl/sites/default/files/2024-07/DO%20Dwarsprofiel%20t.b.v.%20VVA%20dd.%2003-06-24.pdf)
21. <span id="ref-21"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF page 39, green strips (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Designing Protected Bike Lanes."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/designing-protected-bike-lanes/)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [UK Department for Transport, *Cycle Infrastructure Design*, LTN 1/20 (July 2020), Sections 6.4.21 to 6.4.23 and 7.3.4 to 7.3.5.](https://assets.publishing.service.gov.uk/media/5ffa1f96d3bf7f65d9e35825/cycle-infrastructure-design-ltn-1-20.pdf)
24. <span id="ref-24"></span><EvidenceChip tier="legal" /> [FHWA, *Manual on Uniform Traffic Control Devices*, 11th Edition (December 2023), Section 9E.08, "Counter-Flow Bicycle Lanes," pages 1098 to 1101.](https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part9.pdf)
