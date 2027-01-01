---
title: "Downtown Thoroughfare"
description: "A two-lane, 20 mph collector street through a dense downtown or town center, moving buses, bikes, deliveries and some through traffic while working as a place full of people walking."
patternId: COL-DTH-07
status: situational
date: 2026-08-31
image: /patterns/col-dth-07-downtown-thoroughfare-2.png
llms: "A two-lane, 20 mph collector street through a dense downtown or town center, moving buses, bikes, deliveries and some through traffic, up to about 6,000 vehicles a day, while working as a place full of people walking."
---

<script>
  import viewerData from '$lib/data/street-configs/col-dth-07'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'

  const coalition = (summary, text) => ({ summary, content: [text, { cite: 9 }] })
  const guidanceRows = [
    {
      label: 'Travel lane width',
      cells: [
        { summary: '10 ft lanes; 11 ft only on frequent bus or truck routes.', content: ['10 ft. One 11 ft lane each way is a documented exception on a frequent bus or truck route. Nothing wider: 10 ft is the bottom of the federal range and the width NACTO recommends, and narrow lanes help hold 20 mph.'] },
        { summary: '10 to 12 ft range.', content: ['10 to 12 ft on Major Collectors and 10 to 11 ft on Minor Collectors, as typical ranges.', { cite: 4 }, ' AASHTO\'s Green Book gives 10 to 12 ft.', { cite: 5 }, { note: ' The Green Book figure is from the 2004 edition, read in Washington State DOT\'s comparison table.' }] },
        { summary: '10 ft; one 11 ft lane each way for buses and trucks.', content: ['10 ft in urban areas. One 11 ft lane each way may be used on bus and truck routes.', { cite: 6 }] },
        { summary: 'Narrower lanes. City guide: 10 ft.', content: ['The coalition lists narrower travel lanes, without a width.', { cite: 9 }, ' City guide, Minneapolis: 10 ft, with one 11 ft lane each way considered where there are frequent buses or heavy trucks.', { cite: 40 }] },
        { summary: 'Sets the whole roadway: 19 to 21 ft.', content: ['CROW sets a width for the whole roadway, not each lane: at least 5.80 m (19.0 ft) where bikes have their own cycle track, and 6.50 m (21.3 ft) on an important bus route.', { cite: 11 }] },
      ],
    },
    {
      label: 'Number of travel lanes',
      cells: [
        { summary: 'Two, one each way. Up to four, for transit or turns.', content: ['Two lanes, one each way. A third or fourth lane should be a transit lane or a center turn lane. A third or fourth general traffic lane needs a serious, documented exception, after pricing, turn restrictions, transit priority and moving through traffic elsewhere have been tried. A street that truly needs six to eight lanes isn\'t a Collector: see ', { href: '/patterns/arterials/boulevard/', label: 'Boulevard' }, ' or ', { href: '/patterns/arterials/arterial-transit/', label: 'Arterial Transit' }, '.'] },
        { summary: 'No fixed number.', content: ['No fixed number. FHWA\'s guide to crossings without signals lists raised crosswalks for two- and three-lane streets at 30 mph or less, but never for four lanes or more.', { cite: 12 }] },
        { summary: 'Two-lane downtown streets are minor streets.', content: ['No recommended count. City Limits counts two-lane downtown two-way streets among minor streets.', { cite: 3 }, ' NACTO\'s own Downtown Thoroughfare is a different street: an arterial with 6 to 8 lanes.', { cite: 1 }] },
        { summary: 'Not specified. City guide: no undivided four-lane streets.', content: ['The coalition sets no lane count.', { cite: 9 }, ' City guide, Minneapolis: avoid four-lane undivided two-way streets downtown. It also generally prefers one-way streets there, a precedent this page doesn\'t follow.', { cite: 10 }] },
        { summary: 'One lane each way.', content: ['One lane each way, and in principle no separate queuing lanes at intersections.', { cite: 11 }] },
      ],
    },
    {
      label: 'Traffic volume (vehicles per day)',
      cells: [
        { summary: 'About 1,500 to 6,000. Up to 9,000 by exception.', content: ['About 1,500 to 6,000 vehicles a day, as on ', { href: '/patterns/collectors/default/', label: 'Default (Standard Collector)' }, '. From 6,000 to 9,000, a documented reason and stronger crossings. Above 9,000, cut the through traffic or move it to another street, or plan the street as an Arterial. 9,000 is where FHWA\'s table stops listing raised crosswalks on two- and three-lane streets, and this street depends on them.', { cite: 12 }] },
        { summary: 'Urban Collectors: 1,100 to 6,300.', content: ['1,100 to 6,300 for urban Major and Minor Collectors. A typical range for classifying streets, not a limit.', { cite: 4 }] },
        { summary: 'Under 6,000 is typical of a two-lane minor street.', content: ['Fewer than 6,000 a day is a typical trait of a two-lane minor street.', { cite: 3 }, ' Above 6,000, NACTO calls for a protected bike lane.', { cite: 8 }] },
        { summary: 'Not specified. City guide: 5,000 to 17,000 today.', content: ['The coalition sets no volumes.', { cite: 9 }, ' City guide, Minneapolis: its downtown core streets carry 5,000 to 17,000 a day. That describes existing streets, some with more than two lanes. It is not a target.', { cite: 10 }] },
        { summary: 'No figure for this layout.', content: ['CROW gives no volume limit for a 30 km/h distributor road with separate cycle tracks. Its limits of 6,000 and 10,000 a day are for streets with bike lanes painted on the roadway.', { cite: 11 }] },
      ],
    },
    {
      label: 'Bicycle facility',
      cells: [
        { summary: 'Protected bike lane, one-way on both sides, 7 ft, next to the sidewalk.', content: ['A 7 ft one-way protected bike lane on each side,', { cite: 13 }, ' next to the sidewalk and raised partway to its height. At 20 mph and under 6,000 vehicles a day NACTO would accept less. The protection stays anyway, because stopped deliveries, buses and turning cars all cut across a painted lane downtown. That last reason is this publication\'s own reasoning, not a study\'s finding. A two-way bike lane on one side is a discouraged fallback, 12 ft wide.', { cite: 13 }] },
        { summary: 'State example: 7 ft one-way, 12 ft two-way.', content: ['Not mandated. A state example, Florida: 7 ft preferred for a one-way separated bike lane, 12 ft for a two-way one.', { cite: 13 }] },
        { summary: 'Protected above 6,000 a day; 6 to 9 ft preferred.', content: ['A protected bike lane above 6,000 vehicles a day.', { cite: 8 }, ' One-way: 5 ft minimum, 6 to 9 ft preferred, plus the buffer.', { cite: 7 }, ' Its page for downtown two-way streets offers conventional bike lanes or cycle tracks.', { cite: 2 }] },
        { summary: 'Bike lanes. City guide: at sidewalk level, 6 to 7 ft.', content: ['The coalition lists bicycle lanes.', { cite: 9 }, ' City guide, Minneapolis: protected bike lanes at sidewalk level when a downtown street is rebuilt,', { cite: 10 }, ' 6 to 7 ft wide by preference and 5 ft at least on short tight stretches.', { cite: 22 }] },
        { summary: 'Always required: on-road lanes, or cycle tracks where they exist.', content: ['A bike facility is always required. The starting point is red bike lanes on the roadway, 2.20 m (7.2 ft) ideally and 1.70 m (5.6 ft) at least; separate cycle tracks are meant for 50 km/h roads. Cycle tracks that already exist stay, because they are safer than lanes.', { cite: 11 }, ' A municipal example, Maastricht: one-way cycle tracks of 2.50 m (8.2 ft), 2.0 m (6.6 ft) at least.', { cite: 32 }] },
      ],
    },
    {
      label: 'Pedestrian facility',
      cells: [
        { summary: '10 ft clear on both sides, 8 ft minimum, 12 ft where crowded.', content: ['A sidewalk on both sides with 10 ft kept clear for walking, 12 ft where many people walk and never less than 8 ft. Add a 2 ft frontage zone along the buildings, or 6 ft where there is outdoor dining, and a furnishing zone of at least 6 ft including the curb. Dining never narrows the clear walking space.'] },
        { summary: '4 ft minimum route.', content: ['A continuous clear route at least 48 in wide. This is an accessibility floor, not a downtown width.', { cite: 14 }] },
        { summary: '8 to 12 ft downtown.', content: ['A clear walking zone of 8 to 12 ft in downtown and commercial areas.', { cite: 15 }] },
        { summary: 'Sidewalks. City guides: 8 to 12 ft clear.', content: ['The coalition lists sidewalks, without a width.', { cite: 9 }, ' City guides, by zone:', { table: { head: ['City guide', 'Frontage', 'Clear walking', 'Furnishing'], rows: [['Boston, downtown commercial', '2 ft', '12 ft (8 min)', '6.5 ft'], ['Minneapolis, downtown core', '2 ft min', '8 to 10 ft', '6 ft min'], ['Seattle, downtown', '6 ft desirable', '8 ft min', '6 ft min'], ['Portland, civic main street', '2.5 ft', '8 ft', '4.5 ft']] } }, { cite: 16 }, { cite: 10 }, { cite: 17 }, { cite: 18 }] },
        { summary: 'Municipal example: 2.0 m sidewalk.', content: ['A municipal example, Maastricht: 2.0 m (6.6 ft) as the citywide standard, 1.20 m (3.9 ft) at least. Not a downtown figure.', { cite: 32 }, { note: ' Open gap: no Dutch downtown sidewalk width was found in a source this publication can use.' }] },
      ],
    },
    {
      label: 'Crossing spacing',
      cells: [
        { summary: 'At every intersection, and no more than about 300 ft apart.', content: ['A crossing at every intersection, and a midblock crossing where corners are more than about 300 ft apart. Crossings are raised on two- and three-lane streets. A four-lane street needs a signal or a refuge island instead, since FHWA doesn\'t list raised crosswalks for four lanes.', { cite: 12 }, ' See ', { href: '/patterns/intersections/midblock-crossing/', label: 'Midblock Crossing' }, '.'] },
        { summary: 'No spacing number found.', content: [{ note: 'Open gap: no federal spacing figure was found.' }, ' FHWA\'s crossing guide covers what to build at a crossing, not how often to have one.', { cite: 12 }] },
        { summary: 'Every 260 to 330 ft; never over 650 ft.', content: ['The Global Street Design Guide, from NACTO\'s Global Designing Cities Initiative: a level crossing every 80 to 100 m (262 to 328 ft) in urban areas, with gaps over 200 m (656 ft) avoided.', { cite: 29 }] },
        coalition('Frequent and safe crossings.', 'Lists frequent and safe crossings, including median islands, without a distance.'),
        { summary: 'Cross anywhere; raised crossings encouraged.', content: ['People may cross anywhere along the street, but the design should draw them to marked or raised crossings.', { cite: 11 }] },
      ],
    },
    {
      label: 'Speed management',
      cells: [
        { summary: '20 mph, held by design.', content: ['20 mph, at any number of lanes. 10 ft lanes, raised crossings, curb extensions, tight corners and trees close to the curb hold the speed, not the sign alone.'] },
        { summary: 'Engineering study that considers context.', content: ['A speed limit other than the statutory one needs an engineering study that considers the street\'s context.', { cite: 19 }, { note: ' Read in Indiana\'s adopted version of the MUTCD, 11th Edition.' }] },
        { summary: '20 mph.', content: ['20 mph for two-lane downtown two-way streets. Downtown slow zones are also 20 mph, major streets included. 25 mph is its figure for multi-lane downtown streets outside those zones.', { cite: 3 }] },
        { summary: 'Calming elements. City guide: 25 mph.', content: ['The coalition lists curb extensions, narrower lanes and roundabouts, without speeds.', { cite: 9 }, ' City guide, Minneapolis: a 25 mph design speed for its downtown core.', { cite: 10 }] },
        { summary: '30 km/h (19 mph).', content: ['A 30 km/h (19 mph) design speed. Brick paving is the starting point, with no center line, and raised speed reducers at crossings and intersections.', { cite: 11 }] },
      ],
    },
    {
      label: 'Intersection treatment',
      cells: [
        { summary: 'Local: continuous sidewalk, or a raised crossing if busier. Tight downtown corners: protected intersection with a signal. Where there is room: roundabout.', content: [
          { tier: { label: 'Meeting a Local street', body: [{ href: '/patterns/intersections/continuous-sidewalk/', label: 'Continuous Sidewalk / Raised Junction' }, ': the sidewalk and bike lane carry on level across the side street. Where the side street carries more than about 1,000 vehicles a day, use a raised crossing that still looks like road.'] } },
          { tier: { label: 'Meeting a Collector or an Arterial, tight corner', body: ['With buildings at the corners, frequent buses and many people walking, a roundabout or mini-roundabout is impractical. Use a ', { href: '/patterns/intersections/protected-intersection/', label: 'Protected Intersection' }, ' with a ', { href: '/patterns/intersections/signal/', label: 'Signal' }, ': a walk phase every cycle, short cycles, a head start for people walking and biking, and no turn on red. Document why a roundabout doesn\'t fit.'] } },
          { tier: { label: 'Meeting a Collector or an Arterial, with room', body: [{ href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, ', the default in this system wherever two Collector or Arterial streets meet.'] } },
          { tier: { label: 'Meeting a Freeway', body: ['None. No ramps open onto this street.'] } },
        ] },
        { summary: 'Signal only after a study.', content: ['A signal needs an engineering study, and meeting a warrant doesn\'t by itself require one.', { cite: 19 }, { note: ' Read in Indiana\'s adopted version of the MUTCD, 11th Edition.' }] },
        { summary: 'Raised crossings at minor streets; no preferred control at major ones.', content: ['Where a minor street meets it: curb extensions, raised crossings and tight corners.', { cite: 20 }, ' At major intersections NACTO names no preferred control. It asks for head starts for people walking, islands, and no channelized right turns.', { cite: 21 }] },
        coalition('Roundabouts and curb extensions.', 'Lists roundabouts and curb extensions as typical elements.'),
        { summary: 'Roundabout preferred; continuous sidewalk at side streets.', content: ['Side streets: a continuous sidewalk or a raised priority junction, preferably. Another distributor road: preferably a roundabout.', { cite: 11 }] },
      ],
    },
    {
      label: 'Separation / buffer between modes',
      cells: [
        { summary: '6 ft planted strip from traffic; 1 ft edge from walkers.', content: ['A 6 ft furnishing strip with street trees separates the bike lane from the curb. Never less than 3 ft beside loading or parking, so an opening door doesn\'t reach a rider. Between walking and riding, a 1 ft strip that a cane or foot can feel, 0.5 ft at least.', { note: ' Minneapolis would put the wider buffer beside people walking instead. This layout keeps the bike lane next to the sidewalk, away from traffic and doors, so the edge strip matters.' }] },
        { summary: 'State example: 3 ft beside parking, 6 ft preferred beside traffic.', content: ['A state example, Florida: at least 3 ft beside parking. Beside travel lanes at 35 mph or less, 6 ft preferred and 3 ft minimum.', { cite: 13 }] },
        { summary: '2 ft minimum, 3 ft beside parking.', content: ['2 ft minimum, wider preferred, and at least 3 ft beside parking.', { cite: 7 }] },
        { summary: 'Not specified. City guides: 3 ft beside parking.', content: ['The coalition sets no buffer.', { cite: 9 }, ' City guides: Minneapolis asks for 3 ft from the back of the curb beside parking or loading, typically 2 ft elsewhere, a detectable edge where the bike lane touches the walking zone, and, downtown, the wider buffer between walkers and riders.', { cite: 22 }, ' Seattle uses 3 ft beside parking.', { cite: 23 }] },
        { summary: 'Extra space beside parked cars.', content: ['Beside parking, a bike lane needs extra space for opening doors.', { cite: 11 }, { note: ' Open gap: no width was found in the text.' }] },
      ],
    },
    {
      label: 'On-street parking and loading',
      cells: [
        { summary: 'No general parking by default. Loading and accessible spaces first. None within 20 ft of a crosswalk.', content: ['The curb goes first to crosswalk visibility, bus stops, accessible spaces and drop-off, and loading. General parking is discouraged, and highly discouraged on both sides. Bays are 8 ft wide in raised brick, on one side or alternating, with loading bays 40 ft long.', { cite: 25 }, ' Nothing parks within 20 ft of a crosswalk,', { cite: 12 }, ' where a planted curb extension takes the space. Front-in angled parking is highly discouraged.'] },
        { summary: 'Accessible spaces required with marked parking; none within 20 ft of a crosswalk.', content: ['PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets) asks for accessible spaces wherever on-street parking is marked or metered: one for up to 25 spaces on a block perimeter, two for up to 50. A parallel accessible space is 13 ft wide and 24 ft long, with exceptions on some alterations.', { cite: 14 }, ' The Green Book calls 8 ft the desirable minimum parking lane width.', { cite: 33 }, ' FHWA advises keeping parking at least 20 ft from a crosswalk at 25 mph or less.', { cite: 12 }] },
        { summary: 'Transit and bikes first, then deliveries.', content: ['NACTO\'s curbside paper puts transit and safe bicycling first, then deliveries, pick-ups, greening and small public spaces, with managed parking alongside.', { cite: 24 }, ' Downtown, it calls for loading zones at peak times, or deliveries moved off-peak, to end double parking.', { cite: 2 }, ' Parking lanes are 7 to 9 ft.', { cite: 6 }] },
        { summary: 'Not specified. City guides: 8 ft flexible curb zone; 40 ft loading zones.', content: ['The coalition doesn\'t list parking.', { cite: 9 }, ' City guides: Minneapolis uses an 8 ft curbside zone for parking, loading, bike parking, parklets or cafés,', { cite: 35 }, ' and expects off-peak parking or loading downtown as a rule, which this page doesn\'t follow for parking.', { cite: 10 }, ' Denver recommends 40 ft for most loading zones.', { cite: 25 }, ' Seattle sends loading to alleys first.', { cite: 17 }] },
        { summary: 'None on the roadway; beside it is allowed.', content: ['No parking on the roadway. Beside it is allowed, preferably parallel or back-in angled. Loading belongs off the roadway, but where there is a separate cycle track and no median, loading on the roadway is possible.', { cite: 11 }, ' A municipal example, Maastricht: in principle, no parking bays along distributor roads.', { cite: 32 }] },
      ],
    },
    {
      label: 'Transit',
      cells: [
        { summary: 'Buses stop in the lane, with the bike lane behind the stop.', content: ['Buses stop in the travel lane, and the bike lane passes behind the platform. See ', { href: '/patterns/elements/transit-boarding-island/', label: 'Transit Boarding Island' }, '. Where buses are frequent, the third and fourth lanes go to transit before anything else.'] },
        { summary: 'Accessible boarding area.', content: ['A boarding and alighting area 96 in deep and 60 in wide at each stop.', { cite: 14 }] },
        { summary: 'Far-side stops.', content: ['Places bus stops on the far side of major intersections.', { cite: 21 }, { note: ' Open gap: NACTO\'s Transit Street Design Guide wasn\'t read for this row.' }] },
        { summary: 'Bus lanes. City guide: 8 by 60 ft islands.', content: ['The coalition lists designated bus lanes and accessible transit stops.', { cite: 9 }, ' City guide, Minneapolis: a boarding island 8 ft wide and typically at least 60 ft long, with the bike lane behind it.', { cite: 36 }] },
        { summary: 'Buses stop on the roadway.', content: ['Buses stop on the roadway, not in a bay.', { cite: 11 }] },
      ],
    },
    {
      label: 'Property access',
      cells: [
        { summary: 'From an alley or side street. Otherwise one driveway per block face.', content: ['No new driveway where an alley or side street can serve the lot. Otherwise no more than one per block face, as on ', { href: '/patterns/collectors/default/', label: 'Default (Standard Collector)' }, ', with the sidewalk and bike lane level across it.'] },
        { summary: 'Fewer driveways, fewer injuries.', content: ['A state example, Oregon: reducing driveways step by step on urban streets is credited with 25 to 31% fewer injury crashes per step. General urban figures, not downtown ones.', { cite: 27 }] },
        { summary: 'Not addressed for this street.', content: ['The pages read for this pattern don\'t address driveways on downtown streets.'] },
        { summary: 'Not specified. City guide: alleys first.', content: ['The coalition sets nothing on access.', { cite: 9 }, ' City guide, Seattle: alleys are the main place for loading and access downtown.', { cite: 17 }] },
        { summary: 'Allowed from the roadway.', content: ['Direct access to properties is allowed on a 30 km/h distributor road.', { cite: 11 }] },
      ],
    },
  ]
</script>

A Collector street through a dense downtown or town center. It keeps buses, bikes, deliveries and some through traffic moving, up to about 6,000 vehicles a day, while working as a place where many people walk, cross, sit and shop.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="collector" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

At Compact density, use [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> unless the street has to carry Collector traffic.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
20 mph, below the 30 mph Collector default. NACTO recommends 20 mph for two-lane downtown two-way streets, and for downtown slow zones even on major streets.<Citation index={3} />

</SpeedLimitSection>
<ModalHierarchySection classification="collector" rows={[{ tiers: ['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight'] }]}>
Follows the Collector base order without an override. Pedestrian is already first; the downtown setting shows in wider sidewalks, closer crossings and a lower speed.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column comes first: it is the answer. The four columns after it show the layered sources it was built from. The Complete Streets coalition publishes no dimensions, so that column adds city design guides, each labeled as one. Open gaps are marked in the cells rather than guessed at.

<GuidanceTable rows={guidanceRows} caption="Downtown Thoroughfare design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets with city guides, and Dutch practice" />

## Design notes

A [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> is a place people go to. A Downtown Thoroughfare is that and a street the network depends on: it carries buses, deliveries and through trips a Local street shouldn't. The two share a 20 mph speed, so what separates them is the job and the traffic. Compared with [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" />, it has wider sidewalks, closer crossings, a managed curb and a lower speed.

**The name.** NACTO uses the same name for a much larger street: a two-way downtown arterial with 6 to 8 lanes, redesigned as an 84 ft roadway in a 114 ft right of way.<Citation index={1} /> The closer match for this pattern is its Downtown 2-Way Street, a 50 ft roadway in an 80 ft right of way.<Citation index={2} />

### How many lanes

Two lanes, one each way, is the normal street. It can grow to three or four, and the extra lanes should be transit lanes or a center turn lane.

A third or fourth general traffic lane needs a serious, documented exception. "Traffic is heavy" isn't one, since heavy traffic is what the [other tools](/guide/induced-demand/) are for: pricing, transit priority, turn restrictions, and moving through trips to another street. Every added lane also makes the street harder to cross on foot: FHWA lists raised crosswalks for two- and three-lane streets under 9,000 vehicles a day, but not for four lanes at any volume.<Citation index={12} /> A four-lane version needs a signal or a refuge island at its crossings.

A street that truly needs six to eight lanes isn't a Collector. Plan it as a [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" />, or as [Arterial Transit](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> where buses or trains lead.

### Sidewalks and outdoor dining

The sidewalk is what sets this street apart. It has three parts: a frontage zone along the buildings, a clear walking zone, and a furnishing zone at the curb for trees, lights and seats. Boston, Seattle, Portland and Minneapolis all ask for at least 8 ft of clear walking space on their downtown streets, and Boston prefers 12 ft on its busiest.<Citation index={16} /><Citation index={17} /><Citation index={18} /><Citation index={10} />

Outdoor dining takes a wider frontage zone, 6 ft, and never the walking zone. Seattle keeps cafés out of the clear zone entirely.<Citation index={17} />

Street trees need a strip at least 5 ft wide for a large tree,<Citation index={39} /> so the 6 ft furnishing zone can hold them.

### Bike lanes

The bike lanes run next to the sidewalk, behind the trees, so a delivery truck, a stopped bus or an opening car door doesn't push riders into traffic.

A two-way bike lane on one side is a discouraged fallback, for the reasons given on [Default (Standard Collector)](/patterns/collectors/default/#two-way-bike-lanes).

### Curb space

General parking isn't part of this street by default. Downtown curb space has better uses, in this order: clear views at crosswalks, bus stops, accessible spaces and drop-off, loading, bike parking, dining and greenery, and only then short-stay parking.

**Dining at the curb.** Tables in a parking space make a [parklet](/patterns/facilities/plaza-parklet/), and everyone using it would have to cross the bike lane that runs next to the sidewalk. So there is none by default: outdoor dining goes along the buildings instead. A written exception needs a marked crossing, level with the sidewalk and the parklet, and no table service across the bike lane.

**Loading.** In downtown Seattle, 54% of commercial vehicles stopped for 15 minutes or less.<Citation index={26} /> Short bays suit them: Denver recommends 40 ft for most loading zones.<Citation index={25} /> Bays need managing too: 52% of the vehicles seen in Seattle's commercial loading zones were passenger vehicles, some of which may have had permits.<Citation index={26} />

**Accessible spaces.** A parallel accessible space is 13 ft wide and 24 ft long, so it takes 5 ft from the furnishing zone, and no trees stand beside it.<Citation index={14} /> In most of the country, the federal guidelines that set this size are still best practice for city sidewalks rather than an enforceable rule.<Citation index={14} />

**Shops.** Reviews of North American streets mostly find that taking out parking for bike lanes has positive or no significant effects on shops and restaurants, though businesses that depend on drivers may lose.<Citation index={37} /> On Bloor Street in Toronto, customer counts and spending rose after 136 parking spaces were removed; the authors warn against assuming every street will do the same.<Citation index={38} />

### Tight downtown corners

Where two Collector or Arterial streets meet, a roundabout is this system's default, but a tight downtown corner is the named exception. Two 80 ft streets with buildings at the property line leave little room. A mini-roundabout might fit, but it works poorly with frequent buses and crowds on foot; that is this publication's judgment, not a study's finding. Washington State considers them typically unsuited to state routes above 6,000 vehicles a day.<Citation index={34} />

There, use a [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" /> with a signal, and run the signal for people on foot and on bikes:

<div class="cw-tiles">

- **Walk phase every cycle.** Nobody has to press a button.
- **Short cycles.** Toronto prefers 60 to 90 seconds.<Citation index={31} />
- **A head start.** Letting people start crossing a few seconds before turning drivers cut pedestrian crashes by 13% across 105 sites in three cities.<Citation index={30} />
- **No turn on red.** Oregon credits it with 41% fewer pedestrian and bicycle crashes.<Citation index={27} />

</div>

### One-way or two-way

Two-way is the default here, for access, shorter trips and slower traffic: FHWA notes that one-way streets tend to have higher speeds.<Citation index={28} />

It hasn't been shown to be safer. FHWA's pedestrian safety guide says changing a two-way street to one-way generally reduces pedestrian crashes.<Citation index={28} /> Oregon credits the change with 47% fewer crashes of all kinds,<Citation index={27} /> but that figure is weak evidence: it comes from comparing different streets in Shanghai in 2009, not from streets that were changed.<Citation index={42} /> The evidence isn't all on one side: in Hamilton, Ontario, the child pedestrian injury rate was 2.5 times higher on one-way streets.<Citation index={41} /> One-way streets have fewer turning conflicts, so a two-way street has to manage them: with two narrow lanes, 20 mph, raised crossings and protected corners.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> (the Local-scale downtown street, for a place without Collector traffic)
- [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" />
- [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" /> (where six to eight lanes are truly needed)
- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (the same, where transit leads)
- [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" /> (for tight downtown corners)
- [Midblock Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> (where corners are more than about 300 ft apart)
- [Loading Zone](/patterns/facilities/loading-zone/) <IdPill id="FAC-LDZ-16" /> (where deliveries stop)
- [Pick-Up and Drop-Off Zone](/patterns/facilities/pick-up-drop-off-zone/) <IdPill id="FAC-PDZ-18" /> (where riders get in and out)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Four-to-three lane road diet](/retrofits/corridor/four-to-three-lane-road-diet/) <IdPill id="RFT-CDR-01" />
- [One-way to two-way conversion](/retrofits/corridor/one-way-to-two-way-conversion/) <IdPill id="RFT-CDR-04" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Downtown Thoroughfare": a downtown arterial with 6 to 8 lanes, not this pattern.](https://nacto.org/publication/urban-street-design-guide/streets/downtown-thoroughfare/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Downtown 2-Way Street."](https://nacto.org/publication/urban-street-design-guide/streets/downtown-2-way-street/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *City Limits: Setting Safe Speed Limits on Urban Streets* (Summer 2020), minor and major street speeds (pages 49 to 50) and slow zones (page 55).](https://nacto.org/wp-content/uploads/NACTO_CityLimits_SinglePages-1.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Federal Highway Administration, *Highway Functional Classification: Concepts, Criteria and Procedures*, 2023 Edition, Table 3-6, typical volumes and lane widths for Collectors, rechecked in Hawaii DOT's reproduction.](https://rosap.ntl.bts.gov/view/dot/72430)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [AASHTO, *A Policy on Geometric Design of Highways and Streets* ("Green Book"), Collector lane width range, as summarized in Washington State DOT's AASHTO comparison (2009).](https://wsdot.wa.gov/publications/fulltext/ProjectDev/ProjectSummary/Compare_AASHTO-08.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [NACTO, "Lane Width," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [NACTO, "Designing Protected Bike Lanes," *Urban Bikeway Design Guide*, 3rd Edition (2025).](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/designing-protected-bike-lanes/)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [NACTO, *Designing for All Ages & Abilities: Contextual Guidance for High-Comfort Bicycle Facilities* (December 2017), page 4.](https://nacto.org/wp-content/uploads/NACTO_Designing-for-All-Ages-Abilities.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [Smart Growth America, National Complete Streets Coalition, "About" page, typical Complete Street elements.](https://www.smartgrowthamerica.org/programs-and-coalitions/national-complete-streets-coalition/about/)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Downtown Core" (city guide).](https://sdg.minneapolismn.gov/street-types-downtown-core.html)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), provisional design features for 30 km/h distributor roads, Tables 1 to 3, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072 (July 2018), Table 1 (page 16) and parking restriction on crosswalk approach (page 18). Table 1 was rechecked in the 2017 first edition.](https://rosap.ntl.bts.gov/view/dot/42852)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 223, "Bicycle Facilities" (January 2026), Sections 223.2.4.3 and 223.2.4.4.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm223bikes.pdf?sfvrsn=3a8b8a8b_7)
14. <span id="ref-14"></span><EvidenceChip tier="legal" /> [U.S. Access Board, *Public Right-of-Way Accessibility Guidelines* (2023), R211 (accessible parking), R302 (pedestrian access routes), R305 (detectable warnings), R309 (transit stops) and R310 (on-street parking).](https://www.access-board.gov/prowag/technical.html)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [NACTO, "Sidewalk Zones," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-zones/)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [City of Boston, *Complete Streets Guidelines* (2013), "Preferred and Minimum Widths for Sidewalk Zones" (city guide).](https://www.boston.gov/sites/default/files/file/2020/09/Preferred%20and%20Minimum%20Widths%20for%20Sidewalk%20Zones.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Streets Illustrated*, "Downtown" street type and "Sidewalks" (city guide).](https://streetsillustrated.seattle.gov/)
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> [Portland Bureau of Transportation, *Pedestrian Design Guide* (May 2022), Table B-3 (city guide).](https://www.portland.gov/transportation/engineering/documents/portland-pedestrian-design-guide/download)
19. <span id="ref-19"></span><EvidenceChip tier="legal" /> [Indiana DOT, *Indiana MUTCD, 11th Edition* (December 2025), Section 2B.21 (speed limits) and Section 4C.01 (signal needs studies), a state's adopted version of the federal manual.](https://www.in.gov/dA/50996effc7/IMUTCD-Part-4-11th-ed.pdf?language_id=1)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [NACTO, "Intersections of Major and Minor Streets," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/intersections/intersections-of-major-and-minor-streets/)
21. <span id="ref-21"></span><EvidenceChip tier="precedent" /> [NACTO, "Major Intersections," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/intersections/major-intersections/)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Sidewalk Level Protected Bike Lanes" (city guide).](https://sdg.minneapolismn.gov/design-guidance-bikeways-sidewalk-level-protected-bike-lanes.html)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Streets Illustrated*, "Protected Bike Lanes" (city guide).](https://streetsillustrated.seattle.gov/design-standards/bicycle/protected-bike-lanes/)
24. <span id="ref-24"></span><EvidenceChip tier="precedent" /> [NACTO, *Curb Appeal: Curbside Management Strategies for Improving Transit Reliability* (November 2017), page 2.](https://nacto.org/wp-content/uploads/NACTO-Curb-Appeal-Curbside-Management.pdf)
25. <span id="ref-25"></span><EvidenceChip tier="precedent" /> [City of Denver, "Commercial Loading" design considerations, page 28 (city guide).](https://denvergov.org/files/assets/public/v/2/doti/documents/programsservices/parking/commercial-loading-design-considerations.pdf)
26. <span id="ref-26"></span><EvidenceChip tier="evidence" /> [G. Girón-Valderrama, J.L. Machado-León & A. Goodchild, "Commercial Vehicle Parking in Downtown Seattle: Insights on the Battle for the Curb," *Transportation Research Record* (2019).](https://urbanfreightlab.com/wp-content/uploads/2023/04/Commercial-Vehicle-Parking-in-Downtown-Seattle-Insights-on-the-Battle-for-the-Curb.pdf)
27. <span id="ref-27"></span><EvidenceChip tier="legal" /> [Oregon DOT, *Crash Reduction Factor Manual* (November 2026): two-way to one-way conversion, urban driveway density, and no turn on red. The studies behind the factors were not read.](https://www.oregon.gov/odot/Engineering/ARTS/CRF-Manual.pdf)
28. <span id="ref-28"></span><EvidenceChip tier="legal" /> [FHWA, *PEDSAFE: Pedestrian Safety Guide and Countermeasure Selection System* (2004), Chapter 5, page 66, from a regional agency's copy.](https://www.r2ctpo.org/wp-content/uploads/pedsafe_ch5.pdf)
29. <span id="ref-29"></span><EvidenceChip tier="precedent" /> [Global Designing Cities Initiative, *Global Street Design Guide* (2016), "Pedestrian Crossings."](https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-crossings/)
30. <span id="ref-30"></span><EvidenceChip tier="evidence" /> [E. Goughnour et al., *Safety Evaluation of Protected Left-Turn Phasing and Leading Pedestrian Intervals on Pedestrian Safety*, FHWA-HRT-18-044 (October 2018).](https://rosap.ntl.bts.gov/view/dot/37580)
31. <span id="ref-31"></span><EvidenceChip tier="precedent" /> [City of Toronto, *Complete Streets Guidelines* (2017), Chapter 9, Section 9.6 (city guide).](https://www.toronto.ca/wp-content/uploads/2017/11/9873-Chapter-9.pdf)
32. <span id="ref-32"></span><EvidenceChip tier="legal" /> [Gemeente Maastricht, *Handboek Openbare Ruimte* (adopted July 2021), cycle track and sidewalk widths (in Dutch).](https://repository.officiele-overheidspublicaties.nl/CVDR/CVDR661220/1/html/CVDR661220_1.html)
33. <span id="ref-33"></span><EvidenceChip tier="legal" /> [AASHTO "Green Book" on-street parking lane width, as quoted in P. Furth et al., "Parking Lane Width and Bicycle Operating Space," page 1.](https://nacto.org/wp-content/uploads/Part-III-Section-2-Citation-16_-Furth-and-Dulaski.pdf)
34. <span id="ref-34"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01.24 (November 2026), Chapter 1320, page 1320-4: mini-roundabouts.](https://wsdot.wa.gov/publications/manuals/fulltext/M22-01/1320.pdf)
35. <span id="ref-35"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Vehicle Parking and Curbside Uses" (city guide).](https://sdg.minneapolismn.gov/design-guidance-roadways-vehicle-parking-and-curbside-uses.html)
36. <span id="ref-36"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Bus Stops and Bikeways" (city guide).](https://sdg.minneapolismn.gov/design-guidance-transit-stops-bus-stops-and-bikeways.html)
37. <span id="ref-37"></span><EvidenceChip tier="evidence" /> [J. Volker & S. Handy, "Economic impacts on local businesses of investments in bicycle and pedestrian infrastructure: a review of the evidence," *Transport Reviews* 41(4), 2021, pages 401 to 431 (abstract read).](https://doi.org/10.1080/01441647.2021.1912849)
38. <span id="ref-38"></span><EvidenceChip tier="evidence" /> [D. Arancibia et al., "Measuring the Local Economic Impacts of Replacing On-Street Parking With Bike Lanes," *Journal of the American Planning Association* 85(4), 2019, pages 463 to 481 (abstract and introduction read).](https://doi.org/10.1080/01944363.2019.1638816)
39. <span id="ref-39"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Street Trees" (city guide).](https://sdg.minneapolismn.gov/design-guidance-boulevards-and-furnishings-street-trees.html)
40. <span id="ref-40"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Lane Widths" (city guide).](https://sdg.minneapolismn.gov/design-guidance-roadways-lane-widths.html)
41. <span id="ref-41"></span><EvidenceChip tier="evidence" /> [A. Wazana et al., "Are child pedestrians at increased risk of injury on one-way compared to two-way streets?," *Canadian Journal of Public Health* 91(3), 2000, pages 201 to 206 (abstract read).](https://pmc.ncbi.nlm.nih.gov/articles/PMC6979836)
42. <span id="ref-42"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, CMF 5234, "Convert from two-way to one-way traffic," from K. Xie et al., a 2013 study of signalized corridors in Shanghai (Clearinghouse entry read, not the study).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=5234)
