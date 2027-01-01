---
title: Grade-Separated Walk and Bike Crossing
description: A crossing that takes people walking and biking under or over a barrier, on a separate level from motor traffic, where a safe crossing at street level isn't possible or a main bike route meets a very busy intersection.
patternId: INT-GSW-16
status: situational
date: 2026-10-22
image: /patterns/int-gsw-16-walk-bike-underpass.png
llms: A grade-separated crossing for people walking and biking, an underpass or a bridge, used where a safe street-level crossing isn't possible, where a bikeway meets an intersection above 25,000 vehicles a day outside a city center, and wherever possible where a Bicycle Boulevard crosses a bigger street. Underpass first, with the road changing level rather than the person wherever it can; bridges where the barrier is water, a rail line or a road already in a cut.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-gsw-16'
  const guidanceRows = [
    {
      label: 'When to separate levels',
      cells: [
        { summary: 'Only where a safe street-level crossing isn\'t possible, with named exceptions.', content: ['Only where a safe crossing at street level isn\'t possible. Three exceptions look at an underpass first or encourage one: see the row on busy streets.'] },
        { summary: 'Where a street-level crossing can\'t be made safe.', content: ['Texas: where an at-grade crossing can\'t be treated properly, or the barrier rules one out, after an engineering study of all the choices.', { cite: 2 }, ' Washington State: also where many people need to cross a freeway or river with no crossing, or many children or older people cross very wide, busy roads at 40 mph or more.', { cite: 11 }, ' A project of the Federal Highway Administration calls it a last resort.', { cite: 4 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'County guide: new or majorly changed freeways, where feasible.', content: ['Montgomery County, Maryland: new freeways, and freeways being majorly changed, should include grade-separated crossings for the roads that cross them, where feasible.', { cite: 12 }] },
        { summary: 'Where other crossings fail on directness and safety.', content: ['CROW uses it where other crossings fail on directness and safety.', { cite: 3 }] },
      ],
    },
    {
      label: 'Under or over',
      cells: [
        { summary: 'Underpass first, with the road changing level where it can.', content: ['Underpass first, raising the road so people climb as little as possible. A bridge is the natural form over water, a rail line or a road already in a cut.'] },
        { summary: 'Underpasses usually climb less; bridges are seen better.', content: ['Minnesota: an underpass typically needs less change in height. A bridge can be seen from around it.', { cite: 1 }, ' Washington State: design a tunnel nearly level and straight, so people can see through it.', { cite: 11 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'Not specified.', content: ['The county guide lists underpasses and overpasses together and prefers neither.', { cite: 12 }] },
        { summary: 'Underpass, with the road raised about 2 m (6.5 ft).', content: ['The preferred form has the car change level: the road raised about 2 m, so the path dips only part of the way.', { cite: 3 }, { cite: 5 }] },
      ],
    },
    {
      label: 'Underpass headroom',
      cells: [
        { summary: '10 ft.', content: ['10 ft. 8 ft only at a short, tight existing site, with a written reason.'] },
        { summary: '10 ft.', content: ['Texas: at least 10 ft, more where it helps people see through.', { cite: 2 }, ' Minnesota: 10 ft recommended, 8 ft only where space is tight.', { cite: 1 }, ' Wisconsin: 10 ft is standard.', { cite: 8 }, ' Washington State: at least 10 ft.', { cite: 11 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'City standard: 8 ft above any path.', content: ['Boulder, Colorado: at least 8 ft between a sidewalk or multi-use path and anything overhead. The rule doesn\'t name underpasses.', { cite: 13 }] },
        { summary: 'At least 2.50 m (8.2 ft).', content: ['At least 2.50 m.', { cite: 5 }] },
      ],
    },
    {
      label: 'Underpass width',
      cells: [
        { summary: 'At least 14 ft.', content: ['At least 14 ft, wider for a ', { href: '/patterns/collectors/bike-highway/', label: 'Bike Highway' }, ' or where many people use it.'] },
        { summary: '12 to 16 ft.', content: ['Texas: 14 to 16 ft, wider for long, busy urban underpasses.', { cite: 2 }, ' Minnesota: 14 ft preferred for one only for people walking and biking.', { cite: 1 }, ' Wisconsin: at least 12 ft, 14 ft strongly recommended.', { cite: 8 }, ' Washington State: at least 12 ft, 14 to 18 ft depending on use and length.', { cite: 11 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'County guide: 12 ft, or 17 ft with separate bike lanes.', content: ['Montgomery County, for crossings at freeways, between walls and railings: at least 12 ft where a shared path connects, and 17 ft where separated bike lanes connect.', { cite: 12 }] },
        { summary: 'At least 3.50 m (11.5 ft) without a footpath.', content: ['At least 3.50 m without a footpath.', { cite: 5 }] },
      ],
    },
    {
      label: 'Slopes and ramps',
      cells: [
        { summary: 'Keep the climb as small as possible.', content: ['The person climbs as little as possible: the road changes level where it can.'] },
        { summary: '5 percent; up to 8.3 percent as a ramp with landings.', content: ['The accessibility guideline: a walking route in a street right of way slopes no more than 5 percent. A ramp may reach 8.3 percent, with a landing for every 30 in of rise.', { cite: 10 }, ' Texas applies 5 percent, or 8.3 percent with landings, to underpasses and bridges.', { cite: 2 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'Not specified.', content: ['The county guide\'s freeway crossing guidance gives no slope.', { cite: 12 }] },
        { summary: 'A climb people can ride.', content: ['The climb must be rideable. Stairs, lifts and escalators only add to a ramp.', { cite: 3 }] },
      ],
    },
    {
      label: 'Seeing through',
      cells: [
        { summary: 'It has to feel safe, or people won\'t use it.', content: ['An underpass has to feel safe to be used.'] },
        { summary: 'See the exit from the entrance; no hiding places.', content: ['Texas: clear sight lines on the approach and through the underpass.', { cite: 2 }, ' Wisconsin: line the approaches up with the structure, flare the entrances and leave no nooks.', { cite: 8 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'County guide: both ends visible, no sharp turns.', content: ['Montgomery County: try to make every spot on the crossing visible from both ends, and avoid sharp turns.', { cite: 12 }] },
        { summary: 'Short and straight, exit in view.', content: ['Short and straight, with the exit visible from the entrance, walls sloping outward and no hiding places at the entrances.', { cite: 3 }, { cite: 5 }] },
      ],
    },
    {
      label: 'Light and drainage',
      cells: [
        { summary: 'No number of its own; see the sources.', content: ['The Commonway System has not set a lighting level or a drainage slope for underpasses.'] },
        { summary: 'Light enough to see each other; drain it well.', content: ['Texas: where lit, bright enough for people to see one another at night.', { cite: 2 }, ' Wisconsin: recessed, vandal-resistant lights and daylight.', { cite: 8 }, ' Minnesota: poor drainage can close an underpass for a season.', { cite: 1 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'County guide: walking-scale lighting.', content: ['Montgomery County: include pedestrian-scale lighting and wayfinding.', { cite: 12 }] },
        { summary: 'Daylight, and a 2 percent cross-fall.', content: ['As much daylight as possible, plus recessed, vandal-resistant lights.', { cite: 5 }, ' A 2 percent cross-fall on the floor.', { cite: 5 }] },
      ],
    },
    {
      label: 'Busy streets and intersections',
      cells: [
        { summary: 'Above 25,000 vehicles a day outside a city center, underpass first.', content: ['Where a bikeway meets an intersection above 25,000 vehicles a day outside a city center, an underpass comes first, then a bike bridge. Where a Bicycle Boulevard, Bike Highway or Multi-Use Trail crosses a bigger street, an underpass is encouraged wherever possible. On new and rebuilt streets at 40 mph or more, a crossing needs a red light, a roundabout or an underpass. See ', { href: '/patterns/intersections/midblock-crossing/', label: 'Midblock Crossing' }, '.'] },
        { summary: 'An option at complex, fast, busy intersections.', content: ['Minnesota: grade separation may be desirable at especially complex intersections or with high speeds and volumes, after at-grade fixes are considered.', { cite: 1 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'County guide: one tool on its main bike routes.', content: ['Montgomery County lists underpasses and overpasses among the ways to cut delay and improve safety where its breezeways, the main bike routes, cross streets.', { cite: 12 }] },
        { summary: 'Bike tunnels and bridges where feasible.', content: ['A study of Dutch cities found fewer serious bike crashes with motor vehicles where bike and car networks were kept more apart. It links the two and doesn\'t prove cause. Its authors recommend bike tunnels and bridges where feasible.', { cite: 14 }] },
      ],
    },
  ]
</script>

A crossing that takes people walking and biking under or over a barrier, on a separate level from motor traffic, where a safe crossing at street level isn't possible or a main bike route meets a very busy intersection.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

The Overview illustration is based on a [photo by Roepers](https://commons.wikimedia.org/wiki/File:Fietstunnel_Zuidwalweg-Haulewei.jpg), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and changed.

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Possible at any tier where a freeway, rail line, waterway or high-speed road cuts a walking or biking route.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. The Complete Streets column uses county and city documents, because the coalition publishes no dimensions.

<GuidanceTable rows={guidanceRows} caption="Guidance for walking and biking underpasses and bridges by source, from the Commonway System answer through federal and state guidance, NACTO, county and city documents, and Dutch practice" />

## Design notes

In most places, a crossing at street level comes first. Minnesota DOT calls at-grade improvements the first choice, since they usually cost less and people take the direct route.<Citation index={1} /> Texas DOT reserves grade separation for places where an at-grade crossing can't be made safe or the barrier rules one out, such as a freeway, water or a rail line in a cut.<Citation index={2} /> CROW, the Dutch design manual, uses it where other crossings fail on directness and safety.<Citation index={3} /> People skip a crossing that costs them time: many will cross at street level instead when it takes about as long.<Citation index={4} /><Citation index={1} /> The Commonway System classifies this pattern as Situational, informed by that shared state, federal and Dutch guidance.

In two places, the Commonway System looks at an underpass before a street-level crossing:

- **Very busy intersections.** Where a bikeway meets an intersection above 25,000 vehicles a day outside a city center, an underpass is the first choice. A bike bridge is acceptable where an underpass won't work. See [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" />. Existing highway [interchanges](/patterns/intersections/grade-separated-interchange/) <IdPill id="INT-GSI-10" /> on city streets follow the same rule where it applies.
- **Bicycle Boulevards.** Where a [Bicycle Boulevard](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> crosses a bigger street, an underpass is encouraged wherever possible. The road rises over the crossing, and people walking and biking stay at their own level.

Where grades must separate, the person should climb as little as possible. CROW's ideal is that the car, not the cyclist, changes level: an underpass with the road raised about 2 m, so the path dips only part of the way, is its preferred form.<Citation index={3} /><Citation index={5} /> An underpass needs about 2.5 m (10 ft in US practice) of headroom; a bridge over a road needs 4.5 m in the Netherlands and 17.5 ft in Texas.<Citation index={5} /><Citation index={6} /><Citation index={2} /><Citation index={7} /> The bigger climb means longer ramps, more land and more effort.<Citation index={8} /> Over water, over a rail line, or over a road already in a cut, a bridge can sit close to ground level and is the natural form. A bridge that lifts a bike route over a road at street level is its own, discouraged pattern: [Walk and Bike Overpass](/patterns/intersections/walk-bike-overpass/) <IdPill id="INT-OVP-17" />.

An underpass has to feel safe to be used. Pedestrians in one UK study would walk 5.3 extra minutes to avoid an underpass, against 2.4 to avoid a footbridge, and both ranked below a signalized crossing.<Citation index={9} /> CROW's answer is design: short and straight, with the exit visible from the entrance, walls sloping outward, daylight, and no hiding places at the entrances.<Citation index={3} /><Citation index={5} />

<div class="cw-tiles">

- **Headroom and width.** An underpass has 10 ft of headroom and is at least 14 ft wide. 8 ft of headroom is only for a short, tight existing site, with a written reason. A bridge has at least 8 ft of clear width, never less than the sidewalk leading to it.<Citation index={2} />
- **Slopes.** Ramps meet ADA: a 5 percent running slope, or up to 8.3 percent with a landing every 30 in of rise. The climb must be rideable; stairs, lifts and escalators only add to a ramp.<Citation index={2} /><Citation index={3} />
- **Sightlines.** The exit visible on entering; no tall planting, corners or niches near the entrances.<Citation index={5} /><Citation index={2} />
- **Light.** As much daylight as possible, plus recessed, vandal-resistant lighting bright enough for users to see each other at night.<Citation index={5} /><Citation index={2} />
- **Drainage.** A 2 percent cross-fall on the underpass floor. Flooding and debris can close a badly drained underpass for a season.<Citation index={5} /><Citation index={1} />
- **Railings.** On a bridge, 54 in wherever people bike and 42 in where they only walk. Wisconsin DOT sets 42 in as the least and prefers 54; CROW uses at least 1.30 m.<Citation index={8} /><Citation index={6} />

</div>

## Related patterns

<div class="cw-links">

- [Walk and Bike Overpass](/patterns/intersections/walk-bike-overpass/) <IdPill id="INT-OVP-17" /> (the discouraged form: a bridge that lifts a bike route over a road at street level)
- [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> (the street-level crossing that comes first)
- [Bicycle Boulevard](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> (an underpass is encouraged where it crosses a bigger street)
- [Shared-Use Path](/patterns/local-streets/shared-use-path/) <IdPill id="LOC-SUP-13" />
- [Multi-Use Trail / Greenway](/patterns/collectors/multi-use-trail-greenway/) <IdPill id="COL-MUT-06" /> (the paths a crossing like this usually carries)
- [Grade-Separated Interchange](/patterns/intersections/grade-separated-interchange/) <IdPill id="INT-GSI-10" /> (grade separation for motor traffic)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Barrier-crossing / network reconnection retrofit](/retrofits/network/barrier-crossing-network-reconnection-retrofit/) <IdPill id="RFT-NET-03" /> (adds a crossing where none exists)
- [Freeway cap](/retrofits/network/freeway-cap/) <IdPill id="RFT-NET-04" /> (covers a sunken freeway so people cross at ground level)
- [Safer crossing upgrade](/retrofits/intersection/safer-crossing-upgrade/) <IdPill id="RFT-INT-05" /> (when an underpass is the answer, and what to do until then)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Minnesota Department of Transportation, *Minnesota Bicycle Facility Design Manual* (2020), Chapter 7, "Bridge Railing Design," "Vehicle Underpasses" and "Pedestrian and Bicycle Bridges and Underpasses," pp. 7-5 to 7-9.](https://www.dot.state.mn.us/bike/bicycle-facility-design-manual.html)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 19.7.3, "Pedestrian/Bike Bridges and Underpasses."](https://www.txdot.gov/manuals/des/rdw/chapter-19-pedestrian-facilities/19-7-overcrossings-and-underpasses/19-7-3-pedestrian-bike-bridges-and-underpasses.html)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [CROW, *Ontwerpwijzer fietsverkeer*, "Ongelijkvloerse oplossing" (grade-separated solutions), CROW Kennisbank (in Dutch).](https://kennisbank.crow.nl/public/gastgebruiker/WOBU/Ontwerpwijzer_fietsverkeer/Ongelijkvloerse_oplossing/32991) Not rechecked in the December 2026 review, because CROW's terms bar AI use of its site.
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Pedestrian and Bicycle Information Center, "Pedestrian Overpasses/Underpasses," walkinginfo.org (FHWA-funded).](https://www.walkinginfo.org/engineering/crossings-overpasses/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [CROW, *Ontwerpwijzer fietsverkeer*, V51 "Fietsonderdoorgang" (bicycle underpass), CROW Kennisbank (in Dutch).](https://kennisbank.crow.nl/public/gastgebruiker/WOBU/Ontwerpwijzer_fietsverkeer/V51_Fietsonderdoorgang/33078) Not rechecked in the December 2026 review, because CROW's terms bar AI use of its site.
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [CROW, *Ontwerpwijzer fietsverkeer*, V52 "Fietsbrug" (bicycle bridge), CROW Kennisbank (in Dutch).](https://kennisbank.crow.nl/public/gastgebruiker/WOBU/Ontwerpwijzer_fietsverkeer/V52_Fietsbrug/33079) Not rechecked in the December 2026 review, because CROW's terms bar AI use of its site.
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 4.8.6, "Vertical Clearance."](https://www.txdot.gov/manuals/des/rdw/chapter-4--basic-design-criteria/4-8-vertical-alignment/4-8-6-vertical-clearance.html)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Wisconsin Department of Transportation, *Wisconsin Bicycle Facility Design Handbook* (2004, updated 2018), Section 4.15.7 "Grade separations," Table 4-12, Section 4.16.1 "Bridges and overpasses," and Section 4.16.2 "Underpasses and tunnels."](https://wisconsindot.gov/documents/projects/multimodal/bike/facility.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Anciaes, P.R. and Jones, P., "Estimating preferences for different types of pedestrian crossing facilities," *Transportation Research Part F* 52 (2018), pp. 222 to 237.](https://discovery.ucl.ac.uk/id/eprint/10040652/)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R203.7, R302.4, and R407.](https://www.access-board.gov/prowag/complete.html)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual* M 22-01 (November 2026), Section 1510.16, "Pedestrian Grade Separations (Structures)."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [Montgomery County, Maryland, *Complete Streets Design Guide*, version 1.2 (2024), Chapter 6, Section 6.11, "Bikeways at Intersections," Freeway Ramps (p. 226), and Chapter 5 on breezeways (p. 198).](https://montgomeryplanning.org/wp-content/uploads/2024/05/Montgomery-County-Complete-Streets-Design-Guide_v1.2.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [City of Boulder, Colorado, *Design and Construction Standards*, Chapter 2 (effective July 24, 2025), Sections 2.07(H) and 2.08(F).](https://bouldercolorado.gov/media/969/download)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Schepers, P., Heinen, E., Methorst, R. and Wegman, F., "Road safety and bicycle usage impacts of unbundling vehicular and cycle traffic in Dutch urban networks," *European Journal of Transport and Infrastructure Research* 13(3) (2013), pp. 221 to 238.](https://journals.open.tudelft.nl/ejtir/article/download/3000/3187/8330)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [City of San Diego, *Street Design Manual* (2024 edition), Chapter 4, Section 4.3, "Sidewalks for Overpasses and Underpasses," pp. 4-17 to 4-19.](https://sandiego.gov/sites/default/files/2024-12/sdmu-ch4.pdf)
