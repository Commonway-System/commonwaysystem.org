---
title: Default (No Parking, No Direct Property Access)
description: The baseline Arterial, a street that carries through traffic, with one lane each way, a raised median, no parking on the roadway and no private driveways.
patternId: ART-DEF-01
status: recommended
date: 2026-08-29
image: /patterns/art-def-01-default-arterial.png
llms: The baseline Arterial, a street that carries through traffic, with one lane each way, a raised median, no parking on the roadway and no private driveways. One lane each way serves up to about 20,000 vehicles a day; two each way is the most.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/art-def-01'

  const guidanceRows = [
    {
      label: 'Speed',
      cells: [
        { summary: '55 to 30 mph by density. 5 mph less near homes or many crossings.', content: ['55 mph at Undeveloped and Rural, 45 Suburban, 40 Compact, 35 Urban, 30 Core. Subtract 5 mph where the road runs close to homes, schools or healthcare, or where there are three or more crossing points in a quarter mile. The floor is 30 mph.'] },
        { summary: 'Florida: 35 mph or less in centers, up to 45 in general urban areas.', content: ['Florida\'s lane table covers 25 to 35 mph for Urban Center and Core, up to 45 mph for Urban General, and up to 50 mph and over for Suburban.', { cite: 5 }] },
        { summary: '35 mph at most in cities.', content: ['35 mph at most for an urban arterial. A higher speed is possible outside built-up areas.', { cite: 14 }, ' Its later speed tool gives 35 mph only where both activity and conflict are low, and 20 to 25 mph where activity is high.', { cite: 13 }] },
        { summary: 'City guide: 30 to 40 mph.', content: ['City guide, Minneapolis: 30 to 40 mph on Mixed Use Regional Connectors, its largest streets.', { cite: 8 }] },
        { summary: 'About 31 mph, or 43 on some urban roads.', content: ['Urban distributor roads are 50 km/h (31 mph) or 70 km/h (43 mph).', { cite: 28 }, ' A distributor that can\'t be laid out safely for 50 drops to 30 km/h (19 mph).', { cite: 1 }] },
      ],
    },
    {
      label: 'Number of lanes',
      cells: [
        { summary: 'One each way to about 20,000 vehicles a day. Two at most.', content: ['One lane each way with a raised median, up to about 20,000 vehicles a day. Two each way is the most. Any lane beyond that is for transit.'] },
        { summary: 'No fixed number. Three lanes work to about 20,000 a day.', content: ['FHWA sets no number. Its study of four-lane roads cut to three found little effect on capacity in most conditions, with more risk of traffic diverting above about 20,000 vehicles a day.', { cite: 9 }, ' Typical urban volumes are 3,000 to 14,000 on a minor arterial and 7,000 to 27,000 on a principal one.', { cite: 6 }] },
        { summary: 'Not specified.', content: ['Not specified for arterials in the pages read.'] },
        { summary: 'City guide: no number.', content: ['City guide, Minneapolis: no lane count for its largest streets, which typically carry 10,000 vehicles a day or more.', { cite: 8 }] },
        { summary: 'One each way; more is possible.', content: ['One lane each way in the ideal layout of a 50 km/h (31 mph) distributor. More are possible on longer, wider sections built for flow.', { cite: 1 }] },
      ],
    },
    {
      label: 'Lane width',
      cells: [
        { summary: '10 ft to 35 mph, 11 ft at 40 to 45, 12 ft at 50 to 55.', content: ['10 ft at 30 to 35 mph, 11 ft at 40 to 45, 12 ft at 50 to 55. At 30 to 35 mph the outer lane is 11 ft on bus and truck routes and where winters are snowy.'] },
        { summary: 'Florida: the same steps. FHWA: 10 to 12 ft.', content: ['Florida\'s minimums follow the same steps in most places: 10, 11 and 12 ft. It asks for 11 ft on freight routes, and 12 ft on most undivided two-lane roads.', { cite: 5 }, ' FHWA\'s typical range is 10 to 12 ft on minor arterials and 11 to 12 ft on principal ones.', { cite: 6 }] },
        { summary: '10 ft; one 11 ft lane each way for buses and trucks.', content: ['10 ft in urban areas, with one 11 ft lane each way on truck and transit routes. Lanes over 11 ft should not be used.', { cite: 7 }, ' This is guidance for cities, so it doesn\'t speak to a 55 mph rural road.'] },
        { summary: 'City guides: 10 to 11 ft.', content: ['City guide, Minneapolis: 10 to 11 ft on its largest streets, depending on context.', { cite: 8 }, ' City guide, Raleigh: 11 ft on its four-lane divided avenue.', { cite: 35 }] },
        { summary: '9.8 to 11.5 ft.', content: ['3.5 m (11.5 ft) each way on a 50 km/h (31 mph) distributor.', { cite: 1 }, ' Utrecht\'s Langerakbaan draws 3.00 m (9.8 ft) lanes.', { cite: 34 }] },
      ],
    },
    {
      label: 'Median',
      cells: [
        { summary: 'Raised, the whole way. 10 ft wide, more at 40 mph and up.', content: ['A raised median along the whole street. At 35 mph or less it is 10 ft wide, 8 ft at the least. At 40 mph or more it is 22 ft where there is room, which is Florida\'s figure,', { cite: 5 }, ' and never under 10 ft. Where people cross, the refuge is at least 8 ft wide, and the median widens at a turn pocket so the refuge stays whole. The 10 ft figure is the Commonway System\'s own. A center turn lane is only a temporary step in a retrofit.'] },
        { summary: 'Florida: raised at 45 mph and up. 15.5 or 22 ft wide.', content: ['Florida requires a raised or restrictive median on divided roads at 45 mph or more. Widths are 15.5 ft at 25 to 35 mph in most urban places, and 22 ft at 40 to 45 mph.', { cite: 5 }, ' Texas says to consider one above 20,000 vehicles a day where many drivers turn between intersections.', { cite: 4 }] },
        { summary: 'Refuge islands 6 ft wide, 8 to 10 preferred.', content: ['Refuge islands at least 6 ft wide, 8 to 10 ft preferred, recommended where people cross three lanes in one direction.', { cite: 22 }] },
        { summary: 'City guide: planted, 6 ft or wider.', content: ['City guide, Minneapolis: planted medians encouraged on its largest streets,', { cite: 8 }, ' 6 ft or wider, and over 8 ft at main bike crossings.', { cite: 27 }, ' City guide, Raleigh: 17 ft, gutters included, on its four-lane divided avenue.', { cite: 35 }] },
        { summary: 'At least 4.9 ft, not drivable.', content: ['A strip at least 1.5 m (4.9 ft) wide that can\'t be driven over, between the two directions.', { cite: 1 }, ' Utrecht\'s Langerakbaan has a paved median 3.00 m (9.8 ft) wide.', { cite: 34 }] },
      ],
    },
    {
      label: 'Driveways and side streets',
      cells: [
        { summary: 'No private driveways. Streets open to cars at least 660 ft apart.', content: ['No new private driveways. Access comes from side streets, a lane behind, or a ', { href: '/patterns/local-streets/frontage-service-road/', label: 'Frontage / Service Road' }, '. Existing ones close when the property has another way in. Streets open to cars meet it at least 660 ft apart at 45 mph or less, and 1,320 ft above that.', { cite: 12 }, ' Streets in between meet it for walking and biking only. In Core and Urban places with short blocks, 660 ft is a goal.'] },
        { summary: 'Allowed. Florida spaces them 125 to 1,320 ft apart.', content: ['FHWA describes principal arterials as roads that can serve the land beside them directly, driveways included.', { cite: 6 }, ' Florida\'s strictest arterial class spaces connections 660 ft apart at 45 mph or less and 1,320 ft above that. Its loosest allows one every 125 ft.', { cite: 12 }] },
        { summary: 'Three or more crossing points a quarter mile is high conflict.', content: ['No spacing rule. Three or more crossing points in a quarter mile counts as high conflict, which points to a lower speed limit.', { cite: 13 }] },
        { summary: 'City guide: only where there is no alley or side street.', content: ['City guide, Minneapolis: new driveways only where there is no alley or cross street access. Designers look at removing unused ones.', { cite: 8 }] },
        { summary: 'Ideally none.', content: ['Ideally no property access on a 50 km/h (31 mph) distributor.', { cite: 1 }] },
      ],
    },
    {
      label: 'Parking',
      cells: [
        { summary: 'None, at any speed.', content: ['None on the roadway, 30 to 35 mph included. Loading, drop-off and accessible spaces go on side streets or a frontage road. A street that needs parking is a ', { href: '/patterns/arterials/boulevard/', label: 'Boulevard' }, '.'] },
        { summary: 'Florida allows it at 35 mph or less.', content: ['Florida allows it at 35 mph or less, and calls it a key element of urban places that helps manage speed.', { cite: 5 }] },
        { summary: 'Listed as a way to slow traffic.', content: ['On-street parking is on its list of ways to slow traffic, with no measured effects given.', { cite: 16 }] },
        { summary: 'City guide: sized to the street, none included.', content: ['City guide, Minneapolis: the right amount for the street, which may be none. A street without parking may still have loading zones.', { cite: 29 }] },
        { summary: 'None along the roadway.', content: ['No parking along the roadway of a 50 km/h (31 mph) distributor.', { cite: 1 }] },
      ],
    },
    {
      label: 'Bike lanes',
      cells: [
        { summary: '7 ft one-way protected lane on each side.', content: ['A 7 ft one-way ', { href: '/patterns/elements/protected-bike-lane-cycle-track/', label: 'protected bike lane' }, ' on each side, next to the sidewalk. A two-way path is allowed beside a rural road outside towns, and in town beside a road with no driveways and few cross streets.'] },
        { summary: 'Florida: 7 ft painted buffered lane.', content: ['Florida: a bike lane on a new road is 7 ft with its painted buffer.', { cite: 33 }, ' For a separated lane, FHWA prefers 7 ft, with 5 ft at the least.', { cite: 17 }] },
        { summary: 'Protected above 25 mph or 6,000 vehicles a day.', content: ['A protected lane is the only choice for all ages above 25 mph, above 6,000 vehicles a day, or with more than one lane each way.', { cite: 15 }, ' Preferred lane width 6 to 9 ft.', { cite: 36 }] },
        { summary: 'City guides: a trail, or a raised lane.', content: ['City guide, Minneapolis: a trail, where the street is on its all-ages bike network.', { cite: 8 }, ' City guide, Raleigh: a 5 ft raised bike lane on each side.', { cite: 35 }] },
        { summary: 'Separate bike path.', content: ['A bike path separated from the roadway.', { cite: 1 }, ' Utrecht\'s Langerakbaan has a 2.10 m (6.9 ft) one-way path on each side.', { cite: 34 }] },
      ],
    },
    {
      label: 'Walking and crossing',
      cells: [
        { summary: 'Sidewalks both sides, 6 to 12 ft clear, and safe crossings close together.', content: ['Sidewalks on both sides in every built-up place, kept clear of trees, poles and tables: 6 ft in Suburban and Compact places, or 8 ft where nothing separates them from moving traffic; 8 ft in Urban; 10 ft in Core, or 12 ft where crowded. Matching these widths to density is the Commonway System\'s own choice. Safe crossings at most 300 ft apart in Core and Urban places, 400 ft in Compact, and 600 ft in Suburban near stops, shops, schools and parks. At 40 mph or more, every crossing has a red light, a roundabout or an underpass. See ', { href: '/patterns/intersections/midblock-crossing/', label: 'Midblock Pedestrian Crossing' }, '.'] },
        { summary: 'Florida: 6 to 12 ft sidewalks. FHWA: hybrid beacons at 40 mph.', content: ['Florida: 6 ft sidewalks in Suburban and general urban places, 10 ft in centers, 12 ft in cores.', { cite: 19 }, ' FHWA says pedestrian hybrid beacons should be strongly considered for every midblock crossing at 40 mph or more.', { cite: 18 }] },
        { summary: 'Sidewalks both sides; 8 ft beside moving traffic.', content: ['Sidewalks on both sides of every urban street. 6 ft clear is the desired minimum, and 8 ft beside moving traffic.', { cite: 20 }] },
        { summary: 'City guide: 6 to 8 ft clear.', content: ['City guide, Minneapolis: 6 to 8 ft clear, depending on how many people walk and the shops alongside.', { cite: 8 }] },
        { summary: 'Cross at junctions and marked crossings.', content: ['People cross at junctions, at marked crossings, or both.', { cite: 1 }] },
      ],
    },
    {
      label: 'Trees',
      cells: [
        { summary: 'Close to traffic at 35 mph or less. Farther back above.', content: ['Encouraged at 35 mph or less, at least 1.5 ft from traffic. At 40 mph or more, study the roadside first and plant farther back.'] },
        { summary: 'Washington: a clear zone at 40 mph and up.', content: ['Washington State keeps a zone clear of fixed objects at 40 mph or more, and on rural roads at any speed. At 35 mph or less elsewhere, landscaping can stand 1.5 ft from a curbed roadway.', { cite: 21 }] },
        { summary: 'Clear zones don\'t apply in cities.', content: ['Clear zones don\'t apply in urban settings. Lower the design speed instead. Trees come out only in extreme cases.', { cite: 20 }] },
        { summary: 'City guide: trees on both sides.', content: ['City guide, Minneapolis: street trees on both sides, in a strip at least 8 ft wide.', { cite: 8 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
      ],
    },
  ]
</script>

The baseline Arterial: a street that carries through traffic, with one lane each way, a raised median, no parking on the roadway and no private driveways. Homes and shops along it are reached from side streets, a lane behind, or a [Frontage / Service Road](/patterns/local-streets/frontage-service-road/) <IdPill id="LOC-FSR-04" />.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="arterial" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Undeveloped and Core are edge cases.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[55, 45, 40, 35, 30]} guideLink={false} stacked>
Design speed always equals posted speed, following FHWA's idea of self-enforcing roads, which its report applies to two-lane rural highways.<Citation index={2} /> The baseline drops with density, from 55 mph at Undeveloped and Rural to 30 mph at Core. Noise-sensitive neighbors or frequent crossing points each take off 5 mph, but never both, and the result stays at 30 mph or above except through a documented exception. [How Arterial speeds are set](/guide/design-speed/#how-arterial-speeds-are-set) has the full method.

</SpeedLimitSection>
<ModalHierarchySection classification="arterial" rows={[{ tiers: ['transit', 'pedestrian', 'bicycle', 'vehicle', 'freight'] }]}>
Modal hierarchy follows the Arterial base order. The street exists to move people through, so transit leads. People walking and biking come next, ahead of cars and trucks, however heavy the traffic is.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column comes first. The four after it show the sources it was built from. The Complete Streets coalition publishes no dimensions, so that column uses a city design guide, labeled as one.

<GuidanceTable rows={guidanceRows} caption="Default Arterial design guidance by source, from the Commonway System through federal and state guidance, NACTO, a Complete Streets city guide, and Dutch practice" />

## Design notes

This street does one job. The Dutch sort roads the same way: some carry traffic, some give access, and a road that tries to do both is the problem to fix.<Citation index={1} /> American practice is looser. FHWA's own description of a principal arterial includes driveways to individual properties,<Citation index={6} /> so "no direct access" is the Commonway System's rule, not the federal meaning of the word.

The rule only works where there is another way in. Where shops face the road and can't be reached from the side or behind, use a [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" />.

### Lanes

One lane each way is the normal street. The limit of about 20,000 vehicles a day is where congestion starts to push traffic onto other streets. It is not a safety limit, and it was measured on roads with a center turn lane, not a raised median.<Citation index={9} />

More lanes go with more crashes. In a study of 952 street sections in seven US cities, each added lane went with about 20% more crashes between intersections at 30 to 35 mph.<Citation index={10} /> At 40 to 50 mph the study found no clear effect.

Existing roads with more than two lanes each way are candidates for [removing lanes](/retrofits/corridor/five-plus-lane-reallocation/). When traffic grows, widening is the [last option](/guide/induced-demand/).

### Lane width

A 10 ft lane is no less safe than a 12 ft one in town. In the same seven-city study, at 30 to 35 mph, lanes of 10, 11 and 12 ft all had more than twice the crashes of 9 ft lanes, with little difference among the three.<Citation index={10} /> The 11 ft result fell just short of statistical significance. The authors still advise 11 ft at those speeds on transit and truck routes, and where winters bring heavy snow.

### The raised median

A raised median stops left turns across traffic, prevents head-on crashes, and gives people crossing a place to wait. At 33 sites in Florida, replacing a center turn lane with a raised median went with 47% fewer crashes.<Citation index={11} /> In the seven-city study, streets with a raised median had about 30% fewer crashes between intersections than streets with no median, all speeds together. At 40 to 50 mph the effect was not clear.<Citation index={10} />

There are costs. Left turns become U-turns somewhere else, and the design has to leave room for large trucks.<Citation index={23} /> In a Texas survey of business owners, most kinds of shops and restaurants reported more customers after a median went in, but gas stations and auto repair shops reported fewer.<Citation index={24} />

### Driveways

Crashes rise with every step in the number of places to turn. Texas crash rates are nearly three times as high with more than 60 access points a mile as with fewer than 20, whatever the median.<Citation index={4} /> The figures build on national research from 1999.<Citation index={3} /> They compare different roads, and busy commercial strips have other risks too, so driveways may not explain all of the gap.

On an existing Arterial, in this order:

1. Allow no new driveways.
2. When a property is rebuilt, move its entrance to a side street or a shared lane behind.
3. Have neighbors share one driveway.
4. Make what is left right-turn only. The raised median enforces it.

Close a driveway once the property has another way in. Owners often have a legal right of access, so check state rules first. In Florida, for example, the state can revoke a permit when an engineering study shows the driveway causes a safety problem.<Citation index={12} />

### Fire trucks

With one lane each way, a stopped car can block a fire truck, because there is a curb on both sides. So the one-lane street gets a paved edge beside the median, 3 to 4 ft wide, with a low sloped curb a truck can drive onto. It looks different from the lane, so drivers don't treat it as extra width.

- **Lane and edge together give 14 ft clear.** San Francisco uses that figure for the calm side lanes of a boulevard.<Citation index={37} /> Using it on an Arterial is the Commonway System's own choice.
- **It is tight.** The stopped car usually has to pull over as far as it can to let the truck by.
- **The fire department has to agree in writing.** Where local code asks for 20 ft clear, as the model fire code does,<Citation index={38} /> build 20.

### Side streets

Fewer places for cars to turn means fewer places to crash. So streets open to cars meet an Arterial at least 660 ft apart at 45 mph or less, and 1,320 ft above that. Those are Florida's figures for its strictest class of arterial.<Citation index={12} /> The streets in between still meet it, for walking and biking only, so people on foot keep a direct route.

- **Existing streets:** close one to cars only where drivers have another way in and the fire department agrees.
- **Core and Urban places with short blocks:** 660 ft is a goal, with right turns only at the streets in between.

Using these figures this way is the Commonway System's own rule. [Grid](/patterns/network/grid/) <IdPill id="NET-GRD-01" /> covers how close together streets and walking links should be.

### Parking

Parked cars add doors, turns and stops to a street meant for steady movement, so the no-parking rule holds at every speed. The evidence is mixed at 30 to 35 mph, and some of it points the other way:

- A Connecticut study of 250 road segments found that low-speed streets with parking had the lowest rates of fatal and severe crashes of any group.<Citation index={25} />
- Florida and NACTO both count parking as a way to slow drivers.<Citation index={5} /><Citation index={16} />

The rule stands because it keeps this street to one job. Parking also takes the space that bike lanes, trees and crossings need, and the Commonway System has another pattern, the Boulevard, for streets that need it.

### Trees beside the roadway

At 40 mph or more, "farther back" can mean beyond the bike lane and sidewalk, or behind a barrier. A town that wants trees close to the road can lower the speed. The evidence on slow city streets is mixed: one planning study argues that trees and other street features may make urban roads safer.<Citation index={26} /> See [Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" />.

### Buses

An Arterial with ordinary buses is still this pattern. It becomes [Arterial Transit](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> when buses or trains have their own lanes for most of the route. Good stops here:

- **Stop in the lane**, just past the intersection. NACTO generally prefers this where there are transit lanes,<Citation index={30} /> and Utrecht builds local stops without bus bays as its default.<Citation index={31} /> With one lane each way, a line of cars behind the bus can back up into the crosswalk, so the stop sits far enough past it.<Citation index={30} />
- **Have a safe crossing at every stop.** Three-quarters of the 60 US corridors with the most concentrated pedestrian deaths were on bus routes.<Citation index={32} />
- **Pass the bike lane behind the stop**, with a [Transit Boarding Island](/patterns/elements/transit-boarding-island/) <IdPill id="ELM-TBI-41" />. In an Urban place, the 10 ft island takes the 6 ft planted strip, 2 ft from the bike lane and 2 ft from the median. The median narrows from 10 to 8 ft beside the stop, then widens again.
- **Have a seat, and often a shelter.** See [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" />.

### Intersections

A [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> is the default where this street meets another Arterial or a Collector. It also gives drivers a place to turn around, which a raised median makes necessary.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" /> (for a street with shops and homes facing it, or one that needs parking)
- [Frontage / Service Road](/patterns/local-streets/frontage-service-road/) <IdPill id="LOC-FSR-04" /> (where the driveways go instead)
- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (where buses or trains have their own lanes)
- [Stroad (Commercial Arterial)](/patterns/arterials/stroad/) <IdPill id="ART-STD-05" /> (what this pattern's rules prevent)
- [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" /> (the baseline one level down)
- [Median Island](/patterns/elements/median-island/) <IdPill id="ELM-MDI-45" />

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Four-to-three lane road diet](/retrofits/corridor/four-to-three-lane-road-diet/) <IdPill id="RFT-CDR-01" /> (its center turn lane is a first step; the finished street has a raised median)
- [Five-plus lane reallocation](/retrofits/corridor/five-plus-lane-reallocation/) <IdPill id="RFT-CDR-02" />
- [Lane diet](/retrofits/corridor/lane-diet/) <IdPill id="RFT-CDR-03" />
- [One-way to two-way conversion](/retrofits/corridor/one-way-to-two-way-conversion/) <IdPill id="RFT-CDR-04" />
- [Protected bike lane retrofit via lane removal](/retrofits/corridor/protected-bike-lane-lane-removal/) <IdPill id="RFT-CDR-08" />
- [Bridge deck reallocation](/retrofits/corridor/bridge-deck-reallocation/) <IdPill id="RFT-CDR-12" />
- [Bridge replacement cross-section](/retrofits/corridor/bridge-replacement-cross-section/) <IdPill id="RFT-CDR-13" /> (where this street crosses a bridge)
- [Freeway removal](/retrofits/network/freeway-removal/) <IdPill id="RFT-NET-05" /> (where a city freeway comes out)
- [Safer crossing upgrade](/retrofits/intersection/safer-crossing-upgrade/) <IdPill id="RFT-INT-05" /> (one crossing at a time, on a street that exists)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Municipality of Zeist (Netherlands), *Wegencategoriseringsplan*, Gemeenteblad 2025 no. 297319 (July 9, 2025), pages 1, 3 and 17, in Dutch: "gray" roads and the 50 km/h distributor road.](https://zoek.officielebekendmakingen.nl/gmb-2025-297319.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [FHWA, *Self-Enforcing Roadways: A Guidance Report*, FHWA-HRT-17-098: two-lane rural highways posted at 35 mph or more.](https://www.fhwa.dot.gov/publications/research/safety/17098/17098.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Gluck, J., Levinson, H. S., and Stover, V., *Impacts of Access Management Techniques*, NCHRP Report 420 (1999).](http://onlinepubs.trb.org/onlinepubs/nchrp/nchrp_rpt_420.pdf) Read only as reported by Texas DOT.
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Texas DOT, *Access Management Manual*, "Effects on Safety," Table 1-1.](https://www.txdot.gov/manuals/des/acm/chapter-1--access-management-general/section-2--the-benefits-of-access-management/effects-on-safety.html)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 210, "Arterials and Collectors" (January 2026): Tables 210.2.1, 210.3.1 and 210.7.1, Sections 210.2.3 and 210.3.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm210arterialscollectors.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [FHWA, *Highway Functional Classification: Concepts, Criteria and Procedures* (2023), Section 3.1.3 and Table 3-5.](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Lane Width."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Mixed Use Regional Connector" (city guide).](https://sdg.minneapolismn.gov/street-types-mixed-use-regional-connector.html)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [FHWA, *Evaluation of Lane Reduction "Road Diet" Measures on Crashes*, FHWA-HRT-10-053 (2010), page 1.](https://www.fhwa.dot.gov/publications/research/safety/10053/10053.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Johns Hopkins Bloomberg School of Public Health, *A National Investigation on the Impacts of Lane Width on Traffic Safety* (2023), pages 73 to 80 and 87.](https://narrowlanes.americanhealth.jhu.edu/report/JHU-2023-Narrowing-Travel-Lanes-Report.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, countermeasure 7771, "Convert a TWLTL to a raised median," from Abdel-Aty et al. (2014).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=7771) The original study was not read.
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 201, "Design Controls" (January 2026), Section 201.4 and Table 201.4.2.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm201designcontrols.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [NACTO, *City Limits* Quick Guide: conflict density, activity level and speed limits.](https://nacto.org/publication/city-limits-quick-guide/)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Design Speed."](https://nacto.org/publication/urban-street-design-guide/design-controls/design-speed/)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Designing Bikeways for All Ages and Abilities."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Speed Reduction Mechanisms."](https://nacto.org/publication/urban-street-design-guide/design-controls/design-speed/speed-reduction-mechanisms/)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [FHWA, *Separated Bike Lane Planning and Design Guide* (2015), Chapter 5.](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/separated_bikelane_pdg/page07.cfm)
18. <span id="ref-18"></span><EvidenceChip tier="legal" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072, PDF page 27.](https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 222, "Pedestrian Facilities" (January 2026), Table 222.2.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm222peds.pdf)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Sidewalk Design."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-design/)
21. <span id="ref-21"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01, Chapter 1600, "Roadside Safety," Exhibits 1600-1 and 1600-9.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1600.pdf)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pedestrian Safety Islands."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/pedestrian-safety-islands/)
23. <span id="ref-23"></span><EvidenceChip tier="legal" /> [Oregon DOT, *Crash Reduction Factor Manual* (November 2026), pages 94 to 95: raised medians.](https://www.oregon.gov/odot/Engineering/ARTS/CRF-Manual.pdf)
24. <span id="ref-24"></span><EvidenceChip tier="evidence" /> [Eisele, W., and Frawley, W., Texas Transportation Institute, Project Summary Report 3904-S (2000).](https://library.ctr.utexas.edu/hostedPDFs/tti/3904-S.pdf) The answers are what owners reported, and the authors say they are not generalizable.
25. <span id="ref-25"></span><EvidenceChip tier="evidence" /> [Marshall, W. E., Garrick, N. W., and Hansen, G., "Reassessing On-Street Parking," *Transportation Research Record* 2046 (2008), pages 45 to 52.](https://housingandcommunityregeneration.nd.edu/research/reassessing-on-street-parking/) Only the University of Notre Dame's summary was read.
26. <span id="ref-26"></span><EvidenceChip tier="evidence" /> [Dumbaugh, E., "Safe Streets, Livable Streets," *Journal of the American Planning Association* 71(3) (2005).](https://doi.org/10.1080/01944360508976699) Only the abstract was read.
27. <span id="ref-27"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Medians" (city guide).](https://sdg.minneapolismn.gov/design-guidance-roadways-medians.html)
28. <span id="ref-28"></span><EvidenceChip tier="evidence" /> [Schepers, P. et al., "Road safety and bicycle usage impacts of unbundling vehicular and cycle traffic in Dutch urban networks," *European Journal of Transport and Infrastructure Research* 13(3) (2013), Table 1.](https://journals.open.tudelft.nl/ejtir/article/download/3000/3187)
29. <span id="ref-29"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Vehicle Parking and Curbside Uses" (city guide).](https://sdg.minneapolismn.gov/design-guidance-roadways-vehicle-parking-and-curbside-uses.html)
30. <span id="ref-30"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide*, "Stop Placement & Intersection Configuration."](https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/stop-placement-intersection-configuration/)
31. <span id="ref-31"></span><EvidenceChip tier="precedent" /> [City of Utrecht (Netherlands), *Handboek Openbare Ruimte*, PDF page 36, in Dutch.](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
32. <span id="ref-32"></span><EvidenceChip tier="evidence" /> [Schneider, R. J., et al., "United States Fatal Pedestrian Crash Hot Spot Locations and Characteristics," *Journal of Transport and Land Use* 14(1) (2021), page 14.](https://www.jtlu.org/index.php/jtlu/article/view/1825)
33. <span id="ref-33"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 223, "Bicycle Facilities" (January 2026), Section 223.2.1.1, page 3.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm223bikes.pdf)
34. <span id="ref-34"></span><EvidenceChip tier="precedent" /> [City of Utrecht (Netherlands), *Handboek Openbare Ruimte* (2023 file), PDF page 134, Langerakbaan cross-section, in Dutch.](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
35. <span id="ref-35"></span><EvidenceChip tier="precedent" /> [City of Raleigh, Unified Development Ordinance, Section 8.5.6, "Avenue 4-Lane, Divided" (city code).](https://udo.raleighnc.gov/sec-856-major-streets)
36. <span id="ref-36"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Designing Protected Bike Lanes."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/designing-protected-bike-lanes/)
37. <span id="ref-37"></span><EvidenceChip tier="precedent" /> [City of San Francisco, *Better Streets Plan*, "Multi-way Boulevards" (city guide, archived).](https://sfbetterstreets.org/design-guidelines/street-types/multi-way-boulevards/)
38. <span id="ref-38"></span><EvidenceChip tier="legal" /> [2021 Seattle Fire Code, Appendix D, page D-1, which reprints the model International Fire Code's note on its 20 ft minimum.](https://seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf) The model code's own Section 503 was not read.
