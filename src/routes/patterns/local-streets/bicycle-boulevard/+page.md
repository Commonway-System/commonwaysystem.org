---
title: Bicycle Boulevard / Neighborhood Greenway
description: A quiet Local street set up as a main bike route, where people biking share the roadway, through car traffic is kept out, and every bigger street has a safe crossing.
patternId: LOC-BBG-12
status: recommended
date: 2026-08-29
image: /patterns/loc-bbg-12-bicycle-boulevard-neighborhood-greenway.png
llms: A quiet Local street set up as a main bike route, where people biking share the roadway, through car traffic is kept out, and every bigger street has a safe crossing. It is designed for 20 mph and a target of 1,000 vehicles a day, 2,000 at most.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/loc-bbg-12'

  const guidanceRows = [
    {
      label: 'Traffic volume (vehicles per day)',
      cells: [
        { summary: '1,000 target, 2,000 at most.', content: ['1,000 is the target and 2,000 the most.'] },
        { summary: 'Low volume, no number.', content: ['FHWA\'s small-town guide: local streets with low volume and low speed, managed where needed. The text gives no number.', { cite: 2 }] },
        { summary: '500 target; workable to 2,000.', content: ['For all ages: a 500 target, workable up to 2,000 if 95 of 100 drivers stay at or under 20 mph. Generally worthwhile up to 3,000.', { cite: 3 }] },
        { summary: 'City guide: 1,000 target, 2,000 at most.', content: ['City guide, Portland: 1,000 as the goal, 1,500 acceptable and 2,000 the most.', { cite: 1 }] },
        { summary: 'City example: at least two bikes per car.', content: ['A city example, Amsterdam: roughly more than 250 bikes in the busiest hour, and at least two bikes for every car.', { cite: 4 }, { note: ' No limit on cars was found.' }] },
      ],
    },
    {
      label: 'Speed',
      cells: [
        { summary: '20 mph, and measured.', content: ['20 mph, designed and posted. The finished street has to pass: 85 of 100 drivers at or under 20 mph.'] },
        { summary: 'Below 25 mph.', content: ['Slowing features hold speeds below 25 mph.', { cite: 2 }] },
        { summary: '20 mph target; 25 mph outer limit.', content: ['20 mph is the target. The outer limit is 95 of 100 drivers at or under 25 mph.', { cite: 3 }] },
        { summary: 'City guide: 85 of 100 drivers at or under 20 mph.', content: ['City guide, Portland: 20 mph, measured as the speed 85 of 100 drivers stay at or under.', { cite: 1 }] },
        { summary: '30 km/h (19 mph).', content: ['30 km/h (19 mph). Amsterdam uses the bicycle street only on streets with that limit.', { cite: 4 }] },
      ],
    },
    {
      label: 'Slowing features',
      cells: [
        { summary: 'Every 200 to 250 ft.', content: ['Every 200 to 250 ft on straight blocks. Raised corners, mini-roundabouts and traffic circles count.'] },
        { summary: 'Every 300 to 400 ft at most, for 25 mph.', content: ['Slow points no more than 300 to 400 ft apart to hold 25 mph between them.', { cite: 2 }] },
        { summary: 'Humps typically every 150 to 300 ft.', content: ['Humps and cushions are typically 150 to 300 ft apart.', { cite: 5 }] },
        { summary: 'City guide: circles, humps, raised crossings.', content: ['City guide, Minneapolis: traffic circles, speed humps and raised crossings, without a spacing.', { cite: 6 }] },
        { summary: 'City example: bike-friendly humps.', content: ['A city example, Amsterdam: bike-friendly humps, or a raised area where people also cross on foot. No spacing is given.', { cite: 7 }] },
      ],
    },
    {
      label: 'Blocking through cars',
      cells: [
        { summary: 'Required above 2,000 a day.', content: ['Something that blocks through cars, such as a diverter, is required above 2,000 vehicles a day. It is recommended where a street stays above 1,000 after slowing features are in. Posts that block cars need the fire department\'s written agreement.'] },
        { summary: 'Diversion is an option.', content: ['Lists managing car access as one of the tools, and says volumes fall if diversion is included.', { cite: 2 }] },
        { summary: 'Diverters and closures, not just signs.', content: ['Partial and full closures, diagonal diverters and paired one-way blocks. Signs alone saying local traffic only usually fail.', { cite: 5 }] },
        { summary: 'City guides: above 2,000, make changes.', content: ['City guide, Portland: more than 2,000 a day triggers changes.', { cite: 1 }, ' City guide, Minneapolis: diverters that bikes can pass.', { cite: 6 }] },
        { summary: 'Not specified.', content: ['Not specified in the Amsterdam guidance on bicycle streets.', { cite: 4 }] },
      ],
    },
    {
      label: 'Small side streets',
      cells: [
        { summary: 'The side street stops.', content: ['Stop signs all face the side streets, so people biking don\'t stop at every corner.'] },
        { summary: 'Signs favor the boulevard.', content: ['Stop or yield signs are turned to favor the bicycle boulevard.', { cite: 2 }] },
        { summary: 'The side street stops.', content: ['Stop signs face the cross street. An all-way stop only where it is warranted.', { cite: 3 }] },
        { summary: 'City guide: fewer stops, circles with yield signs.', content: ['City guide, Minneapolis: reduce the need for bikes to stop, for example with traffic circles that have yield signs.', { cite: 6 }] },
        { summary: 'City example: bikes have priority.', content: ['A city example, Amsterdam: bikes on the street have priority over side streets.', { cite: 4 }] },
      ],
    },
    {
      label: 'Crossing bigger streets',
      cells: [
        { summary: 'Required, with 50 chances an hour to cross.', content: ['A safe crossing at every bigger street, with at least 50 chances an hour to cross. An underpass is encouraged wherever possible.'] },
        { summary: 'Chosen by speed, traffic and width.', content: ['Choose the crossing from the bigger street\'s speed, traffic and width. A median island is at least 8 ft deep, so a bike fits.', { cite: 2 }] },
        { summary: 'Beacons, signals or islands.', content: ['Flashing beacons, hybrid beacons, signals and crossing islands.', { cite: 3 }] },
        { summary: 'City guide: 50 chances an hour, 100 preferred.', content: ['City guide, Portland: at least 50 chances an hour to cross, and 100 preferred.', { cite: 1 }] },
        { summary: 'City example: bikes may yield.', content: ['A city example, Amsterdam: where the bicycle street has to yield, its red paving stops at the corner.', { cite: 7 }] },
      ],
    },
    {
      label: 'Roadway and markings',
      cells: [
        { summary: '20 ft, no center line, sharrows.', content: ['20 ft curb to curb with no center line, as on the Default Local street. Sharrows mark the route once the street meets its speed and traffic limits.'] },
        { summary: '12 to 22 ft, no center line.', content: ['A shared roadway of 12 to 22 ft, with 7 ft for parking. No center line, and sharrows in the center of the lane.', { cite: 2 }, ' Oregon\'s ordinary street with no parking is 20 ft.', { cite: 11 }] },
        { summary: 'No center line; sharrows every 100 to 250 ft.', content: ['No center line. Sharrows near the center of the lane every 100 to 250 ft. People may bike both ways even where cars go one way.', { cite: 3 }] },
        { summary: 'City guide: markings and signs, no width.', content: ['City guide, Minneapolis: boulevard markings, wayfinding signs and street signs.', { cite: 6 }, ' The neighborhood street it builds on has a 16 ft shared roadway between 7 ft parking lanes.', { cite: 12 }] },
        { summary: 'City example: 4.5 to 5.5 m (14.8 to 18 ft), red.', content: ['A city example, Amsterdam: two tracks of 2.25 to 2.75 m (7.4 to 9.0 ft) in red asphalt, not counting edge strips. Parking is parallel, with a buffer, and best on one side only.', { cite: 4 }, ' The town of Aalsmeer: 4.00 m (13.1 ft) of red asphalt between 0.50 m (1.6 ft) brick edges, with 2.00 m (6.6 ft) sidewalks.', { cite: 13 }] },
      ],
    },
  ]
</script>

A quiet Local street set up as a main bike route, where people biking share the roadway, through car traffic is kept out, and every bigger street has a safe crossing.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case, thinning for the same reason as [Continuous Sidewalk / Raised Junction](/patterns/intersections/continuous-sidewalk/): a disconnected, cul-de-sac-heavy grid gives it fewer parallel, low-traffic routes to use. Undeveloped and Rural are unlikely pairings.

</div>

<RelatedMedia id={fm.patternId} />

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
20 mph, the Local default. A finished street has to show that 85 of 100 drivers stay at or under it. That pass mark is the Commonway System's own, and Portland uses the same one.<Citation index={1} />

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['bicycle', 'pedestrian', 'transit', 'vehicle', 'freight'] }]}>
Biking comes first, ahead of the normal Local order, because carrying a bike route is what this street is for.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column is the answer. The others show what it was built from. The Complete Streets coalition publishes no dimensions, so that column uses city guides, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Bicycle Boulevard design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets with city guides, and Dutch practice" />

## Design notes

This is a [Default Local street](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> with the same width, sidewalks and fire access. Three things make it a bicycle boulevard: less car traffic, priority at side streets, and safe crossings of bigger ones.

### Traffic

Quiet is what makes sharing work. At 1,000 vehicles a day, someone biking in the busiest hour is passed about 7 times in 10 minutes. At 3,000, it is about 23 times.<Citation index={1} />

Slowing features come first. If the street still carries more than 1,000 vehicles a day, a [Modal Filter](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> is recommended. Above 2,000 it is required. A street that can't get below 2,000 is not a bicycle boulevard, and needs protected bike lanes instead.

Count the streets next to it before and after, because some of the traffic moves there. On SE Clinton Street in Portland, diverters cut traffic by 34 to 75%, while one nearby side street gained 467 vehicles a day. Only one of 35 nearby spots ended above the city's limit of 1,000. Speeds on Clinton barely changed, so diverters don't replace slowing features.<Citation index={8} />

### Crossing bigger streets

A route is only as good as its worst crossing, so this part is required. Each crossing:

- suits the bigger street's lanes, traffic and speed; see [Midblock Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" />
- gives at least 50 chances an hour to cross, which is Portland's standard<Citation index={1} />
- has a refuge island deep enough for a bike, where there is an island: 10 ft on a main bike route, the Commonway System's own number

Wherever possible, build an underpass. The bigger road rises over the crossing, and people biking and walking stay at their own level. See [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" />.

### Small corners

Stop signs all face the side streets. This is an exception to the alternating stop signs used elsewhere on Local streets; see [Stop / Yield (Two-Way)](/patterns/intersections/stop-yield/) <IdPill id="INT-SYD-05" />. Priority can also invite drivers to speed, so the slowing features matter more here, not less.

### Markings and surface

A [Sharrow](/patterns/elements/sharrow/) <IdPill id="ELM-SHR-39" /> marks the route here and nowhere else, and only on a finished street that meets its speed and traffic limits. It doesn't make a busy street safe to share. Paving that lets water through stays off the roadway, because it makes the ride bumpy; see [Pervious Pavement](/patterns/elements/pervious-pavement/) <IdPill id="ELM-PVP-22" />.

### Evidence

- **For:** in Berkeley, California, bicycle boulevards had crash rates two to eight times lower for people biking than the arterials beside them. When crashes happened, they were no less severe. The study compares different streets, and doesn't show what happens when a street is converted.<Citation index={9} />
- **Caution:** on 87 bicycle streets in the Netherlands, streets with parking, a center line or more intersections had more injury crashes, and those with more usable riding width had fewer.<Citation index={10} /> These are links, not proof of cause.
- **Missing:** no before-and-after crash study of a bicycle boulevard was found.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, shared roadway and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Bike Highway](/patterns/collectors/bike-highway/) <IdPill id="COL-BHG-04" /> (the Collector-scale bike route, on its own path instead of a shared roadway)
- [Modal Filter / Point Closure](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> (keeps through cars out)
- [Continuous Sidewalk / Raised Junction](/patterns/intersections/continuous-sidewalk/) <IdPill id="INT-CSJ-06" /> (where a quiet Local street meets a Collector)
- [Midblock Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> (which crossing suits which street)
- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> (for streets too busy to share)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Parking-lane reallocation](/retrofits/corridor/parking-lane-reallocation/) <IdPill id="RFT-CDR-05" />
- [Modal filtering / Low Traffic Neighborhood retrofit](/retrofits/network/modal-filtering-low-traffic-neighborhood-retrofit/) <IdPill id="RFT-NET-01" /> (applies within this pattern rather than turning it into something else)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Portland Bureau of Transportation, *Neighborhood Greenways Assessment Report* (2015), PDF pages 5, 11 to 12 and 18 to 19 (city guide).](https://efiles.portlandoregon.gov/record/7969799/file/document)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), PDF pages 32 to 37 (bicycle boulevards) and 99 (speed management).](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Bike Boulevards."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/bikeways-on-low-speed-low-volume-streets/bike-boulevards/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Gemeente Amsterdam, *Afwegingskader: Fietsstraten, fietspaden en fietsstroken* (September 2019), PDF pages 10 to 11, in Dutch.](https://openresearch.amsterdam/image/2020/3/12/fietsstraten_paden_stroken.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Vehicle Speed and Volume Management."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/vehicle-speed-and-volume-management/)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Neighborhood Greenways: Bicycle Boulevards" (city guide).](https://sdg.minneapolismn.gov/design-guidance-bikeways-neighborhood-greenways-bicycle-boulevards.html)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Gemeente Amsterdam, *Puccinimethode: Handboek Rood* (February 2024), PDF page 75, bicycle streets, in Dutch.](https://openresearch.amsterdam/image/2024/5/7/puccinimethode_handboek_rood_i.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [City of Portland, *SE Clinton Neighborhood Greenway Enhancement Project Report* (November 2016), pages 6 to 7.](https://www.portland.gov/sites/default/files/2020-09/clinton-final-report-11-29-16-619458.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [E. Minikel, "Cyclist Safety on Bicycle Boulevards and Parallel Arterial Routes in Berkeley, California," *Accident Analysis & Prevention* 45 (2012), pages 241 to 247.](https://nacto.org/wp-content/uploads/Minikel-2011.pdf) Only the abstract was read.
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [S. Gebhard et al., "Exploring the role of exposure and design characteristics in the safety of bicycle streets in the Netherlands," *Journal of Safety Research* 99 (2026), pages 103 to 113.](https://doi.org/10.1016/j.jsr.2026.09.002) Only the abstract was read.
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [State of Oregon, *Neighborhood Street Design Guidelines* (November 2000), page 19.](https://www.oregon.gov/lcd/Publications/NeighborhoodStreetDesign_2000.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Urban Neighborhood," Figure 2.3.1 (city guide).](https://sdg.minneapolismn.gov/street-types-urban-neighborhood.html)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Gemeente Aalsmeer, *LIOR 2024*, PDF pages 64 to 65, bicycle streets (in Dutch).](https://www.aalsmeer.nl/sites/aalsmeer/files/2024-12/LIOR%20Aalsmeer%202024.pdf)
