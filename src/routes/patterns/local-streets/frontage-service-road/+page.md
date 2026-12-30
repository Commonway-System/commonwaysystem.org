---
title: Frontage / Service Road
description: A calm 20 mph access lane beside a faster road, so homes and shops are reached from here and not from the fast lanes.
patternId: LOC-FSR-04
status: recommended
date: 2026-08-29
image: /patterns/loc-fsr-04-frontage-service-road.png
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
        { summary: 'Not researched.', content: [{ note: 'No city rule on direction was rechecked.' }] },
        { summary: 'Not specified.', content: ['The Dutch guide read sets no direction for parallel roads.', { cite: 4 }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'Both ways, sharing the lane.', content: ['Both ways, sharing the 20 mph lane, with signs and markings where bikes run against the cars.'] },
        { summary: 'Not specified.', content: ['Texas: its frontage road section gives no bike design for a calm one.', { cite: 1 }] },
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
  ]
</script>

A calm access lane beside a faster road, so homes and shops are reached from here and not from the fast lanes.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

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
- **Bikes** go both ways, so nobody has to cross the big road to ride back. Drivers at each corner and driveway need signs and markings telling them to look both ways.

In Texas, making four two-way frontage roads one-way went with 57% fewer injury crashes between intersections, compared with similar roads.<Citation index={10} /> Those were fast roads beside freeways, so the size of the drop may not carry over to a 20 mph lane.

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
