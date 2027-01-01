---
title: Walk and Bike Overpass
description: A bridge that lifts a walking and biking route over a road that stays at street level. Discouraged on bike routes, where an underpass asks for far less climbing; the right call over a road in a cut, for walking-only crossings, and where an underpass won't work.
patternId: INT-OVP-17
status: situational
date: 2026-10-22
image: /patterns/int-ovp-17-walk-bike-overpass.png
llms: A walking and biking bridge over a road that stays at street level. Situational / Discouraged on bike routes, because it must clear trucks (about 17.5 ft in US practice, 4.5 m in the Netherlands) where an underpass needs about 10 ft or 2.5 m. Still the right call over a road already in a cut, for walking-only crossings, and where an underpass won't work, including at intersections above 25,000 vehicles a day outside a city center.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-ovp-17'
  const guidanceRows = [
    {
      label: 'When a bridge is right',
      cells: [
        { summary: 'Over a road in a cut, for walking-only crossings, or where an underpass won\'t work.', content: ['Discouraged on bike routes over a street-level road. Right over a road already in a cut, for walking-only crossings, and where an underpass can\'t be kept safe or dry or won\'t work.'] },
        { summary: 'Best where no ramp is needed.', content: ['Washington State: bridges work better where what they cross sits below ground level.', { cite: 12 }, ' A project of the Federal Highway Administration says the same of a sunken freeway.', { cite: 9 }, ' The 2003 federal traffic control manual found overpasses easier than underpasses to maintain and supervise at school crossings.', { cite: 1 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'County guide: at freeways, where feasible.', content: ['Montgomery County, Maryland: new or majorly changed freeways should include grade-separated crossings, preferably ones that avoid the ramps.', { cite: 13 }] },
        { summary: 'An underpass is often better for cycling.', content: ['CROW rates an underpass as often better for cyclists than a bridge, and weighs personal safety more heavily in deserted places.', { cite: 8 }, ' A bridge is often cheaper.', { cite: 3 }] },
      ],
    },
    {
      label: 'Height over the road',
      cells: [
        { summary: 'No number of its own; it must clear trucks.', content: ['The bridge has to clear trucks. The sources give the height.'] },
        { summary: 'About 17.25 to 17.5 ft.', content: ['Texas: 17.5 ft for walking and biking overpasses, 19.5 ft on its freight network.', { cite: 2 }, ' Wisconsin: 17 ft 9 in desirable, 17 ft 3 in at least.', { cite: 6 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'City standard: 17.5 ft over streets.', content: ['Boulder, Colorado: at least 17.5 ft for all overhead structures, measured from the top of the street.', { cite: 14 }] },
        { summary: '4.50 m (14.8 ft).', content: ['4.50 m over a road.', { cite: 3 }] },
      ],
    },
    {
      label: 'Bridge width',
      cells: [
        { summary: 'The full walking and biking space carries across.', content: ['A bridge carries the pattern of the street or path on either side: its walking and biking space continues across.'] },
        { summary: 'At least 8 ft for walking; 12 to 14 ft shared.', content: ['Texas: at least 8 ft, and never narrower than the sidewalk leading to it.', { cite: 4 }, ' Washington State: at least 8 ft if only for walking; consider 14 ft where shared with biking or enclosed.', { cite: 12 }, ' Minnesota: 14 ft preferred, 12 ft at least.', { cite: 7 }, ' Wisconsin, shared paths: 12 ft at least, 14 ft desirable.', { cite: 6 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'County guide: 12 ft, or 17 ft with separate bike lanes.', content: ['Montgomery County, for crossings at freeways: at least 12 ft where a shared path connects, and 17 ft where separated bike lanes connect.', { cite: 13 }] },
        { summary: '3.00 to 3.50 m (10 to 11.5 ft) for a bike path.', content: ['At least 3.00 to 3.50 m for a bike path, depending on footpaths.', { cite: 3 }] },
      ],
    },
    {
      label: 'Stairs, ramps and lifts',
      cells: [
        { summary: 'A rideable ramp first; stairs only add to it.', content: ['The climb on a bike route must be rideable.'] },
        { summary: 'A ramp or elevator where the approach tops 5 percent.', content: ['The accessibility guideline: where the approach is steeper than 5 percent, a ramp or elevator is required.', { cite: 11 }, ' Washington State: where ramps aren\'t feasible, provide both elevators and stairs.', { cite: 12 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'Not specified.', content: ['The county guide\'s freeway crossing guidance says nothing on stairs or lifts.', { cite: 13 }] },
        { summary: 'Stairs, lifts and escalators only as extras.', content: ['The ramp itself must be rideable. Stairs with a bike gutter, lifts and escalators only add to it. Switchbacks and spirals fit a ramp into less land.', { cite: 8 }, { cite: 3 }] },
      ],
    },
    {
      label: 'Railings and screens',
      cells: [
        { summary: '54 in where people bike, 42 in on a walking-only bridge.', content: ['54 in wherever people bike, 42 in on a bridge only for walking.'] },
        { summary: '42 in at least, 54 in where people ride close.', content: ['Minnesota: at least 54 in where bikes ride close to the railing. It reports the AASHTO national minimum as 42 in.', { cite: 7 }, ' Wisconsin: 42 in at least, 54 in recommended, and a screen over roads where thrown objects are a risk.', { cite: 6 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'Not specified.', content: ['The county guide gives clear width between walls and railings but no railing height.', { cite: 13 }] },
        { summary: 'At least 1.30 m (51 in); wind screens help.', content: ['At least 1.30 m, with a wind screen on an exposed span.', { cite: 3 }] },
      ],
    },
    {
      label: 'Getting people to use it',
      cells: [
        { summary: 'Keep the climb and detour small.', content: ['People skip a crossing that costs them time, so the climb and detour stay as small as they can.'] },
        { summary: 'Short, direct routes; many skip slower ones.', content: ['Many people won\'t use a bridge if crossing at street level takes about the same time or less.', { cite: 9 }, ' Texas: an overpass will not be used simply because it improves safety.', { cite: 4 }] },
        { summary: 'Not researched.', content: [{ note: 'No NACTO guidance on grade separation was read.' }] },
        { summary: 'County guide: visible, lit and without sharp turns.', content: ['Montgomery County: visible from both ends, no sharp turns, walking-scale lighting, wayfinding and public art.', { cite: 13 }] },
        { summary: 'Lower the road a little to shorten the climb.', content: ['The road can sit slightly below ground level to shorten the climb.', { cite: 8 }, { cite: 3 }] },
      ],
    },
  ]
</script>

A bridge that lifts a walking and biking route over a road that stays at street level. Discouraged on bike routes, where an underpass asks for far less climbing.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

The Overview illustration is based on a [photo by Mjrmtg](https://commons.wikimedia.org/wiki/File:E_Oglethorpe_Blvd_WB_at_pedestrian_bridge_overpass.jpg), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and changed.

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" />

Most common over freeways and high-speed arterials. Bridges over water and rail lines are covered by [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" />.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. The Complete Streets column uses county and city documents, because the coalition publishes no dimensions.

<GuidanceTable rows={guidanceRows} caption="Guidance for walking and biking overpasses by source, from the Commonway System answer through federal and state guidance, NACTO, county and city documents, and Dutch practice" />

## Design notes

US practice often builds overpasses. The 2003 edition of the MUTCD, the federal traffic control manual, found them more satisfactory than underpasses for school crossings, since they are easier to maintain and supervise.<Citation index={1} /> The current edition doesn't repeat that. Over a road, though, a bridge has to clear trucks: 17.5 ft in Texas, 4.50 m in the Netherlands. An underpass needs about 10 ft, or 2.50 m.<Citation index={2} /><Citation index={3} /><Citation index={4} /><Citation index={5} /> Wisconsin DOT notes that an overpass usually needs the greater change in height, and so longer ramps, more land and more cost.<Citation index={6} /> Minnesota DOT says a bridge over a road often needs a significant change in height.<Citation index={7} /> CROW, the Dutch design manual, rates an underpass as often better for cyclists than a bridge: the cyclist builds speed going down and spends it climbing out.<Citation index={3} /><Citation index={8} /> The Commonway System classifies a walk and bike overpass over a street-level road as Situational / Discouraged on bike routes, informed by CROW's bicycle bridge guidance and the height comparisons in the Wisconsin and Minnesota manuals. The preferred form is an underpass, ideally with the road raised a little: see [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" />.

## When an overpass is the right call

<div class="cw-tiles">

- **The road is already in a cut.** Where the road sits below the land around it, a bridge needs little or no ramp. Overpasses work best where the ground allows a structure without ramps.<Citation index={9} />
- **Very busy intersections.** Where a bikeway meets an intersection above 25,000 vehicles a day outside a city center, an underpass is the first choice. A bike bridge is the second, where an underpass won't work. See [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" />.
- **Walking-only crossings.** Pedestrians in one UK study would walk 5.3 extra minutes to avoid an underpass, against 2.4 to avoid a footbridge.<Citation index={10} />
- **Where an underpass can't be kept safe.** CROW weighs personal safety more heavily in deserted places than in busy ones. A bridge in the open can be seen from all around; an underpass can't.<Citation index={8} /><Citation index={7} />
- **Where an underpass can't be kept dry.** High groundwater makes an underpass costlier, and flooding and debris can close one for a season.<Citation index={8} /><Citation index={7} />
- **Cost.** A bridge is often cheaper than an underpass.<Citation index={3} />

</div>

## Designing one well

<div class="cw-tiles">

- **Lower the road a little.** Where a bridge crosses a road, the road can sit slightly below ground level to shorten the climb.<Citation index={8} /><Citation index={3} />
- **A rideable climb.** The ramp itself must be rideable; stairs with a bike gutter, lifts and escalators only add to it. Switchbacks and spirals fit a ramp into less land.<Citation index={8} /><Citation index={3} />
- **Railings and wind.** 54 in wherever people bike, 42 in on a bridge only for walking. Wisconsin DOT sets 42 in as the least and prefers 54 on long or high bridges; CROW uses at least 1.30 m. A wind screen helps on an exposed span.<Citation index={6} /><Citation index={3} />
- **Fear of heights.** Narrow, high, long bridges can cause it, made worse by low railings and poor sightlines.<Citation index={8} />
- **Width.** At least 8 ft of clear width in Texas, never less than the sidewalk leading to it; CROW sets at least 3.00 to 3.50 m for a bike path, depending on footpaths.<Citation index={4} /><Citation index={3} />

</div>

## Related patterns

<div class="cw-links">

- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (the preferred form, with an underpass first)
- [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> (the street-level crossing that comes before either)
- [Grade-Separated Interchange](/patterns/intersections/grade-separated-interchange/) <IdPill id="INT-GSI-10" /> (grade separation for motor traffic)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Federal Highway Administration, *Manual on Uniform Traffic Control Devices*, 2003 Edition, Section 7F.02 "Types of Grade-Separated Crossings."](https://mutcd.fhwa.dot.gov/htm/2003/part7/part7f.htm)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 4.8.6, "Vertical Clearance."](https://www.txdot.gov/manuals/des/rdw/chapter-4--basic-design-criteria/4-8-vertical-alignment/4-8-6-vertical-clearance.html)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [CROW, *Ontwerpwijzer fietsverkeer*, V52 "Fietsbrug" (bicycle bridge), CROW Kennisbank (in Dutch).](https://kennisbank.crow.nl/public/gastgebruiker/WOBU/Ontwerpwijzer_fietsverkeer/V52_Fietsbrug/33079) Not rechecked in the December 2026 review, because CROW's terms bar AI use of its site.
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 19.7.3, "Pedestrian/Bike Bridges and Underpasses."](https://www.txdot.gov/manuals/des/rdw/chapter-19-pedestrian-facilities/19-7-overcrossings-and-underpasses/19-7-3-pedestrian-bike-bridges-and-underpasses.html)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [CROW, *Ontwerpwijzer fietsverkeer*, V51 "Fietsonderdoorgang" (bicycle underpass), CROW Kennisbank (in Dutch).](https://kennisbank.crow.nl/public/gastgebruiker/WOBU/Ontwerpwijzer_fietsverkeer/V51_Fietsonderdoorgang/33078) Not rechecked in the December 2026 review, because CROW's terms bar AI use of its site.
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Wisconsin Department of Transportation, *Wisconsin Bicycle Facility Design Handbook* (2004, updated 2018), Section 4.15.7 "Grade separations," Table 4-12, Section 4.16.1 "Bridges and overpasses," and Section 4.16.2 "Underpasses and tunnels."](https://wisconsindot.gov/documents/projects/multimodal/bike/facility.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Minnesota Department of Transportation, *Minnesota Bicycle Facility Design Manual* (2020), Chapter 7, "Bridge Railing Design," "Vehicle Underpasses" and "Pedestrian and Bicycle Bridges and Underpasses," pp. 7-5 to 7-9.](https://www.dot.state.mn.us/bike/bicycle-facility-design-manual.html)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [CROW, *Ontwerpwijzer fietsverkeer*, "Ongelijkvloerse oplossing" (grade-separated solutions), CROW Kennisbank (in Dutch).](https://kennisbank.crow.nl/public/gastgebruiker/WOBU/Ontwerpwijzer_fietsverkeer/Ongelijkvloerse_oplossing/32991) Not rechecked in the December 2026 review, because CROW's terms bar AI use of its site.
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [Pedestrian and Bicycle Information Center, "Pedestrian Overpasses/Underpasses," walkinginfo.org (FHWA-funded).](https://www.walkinginfo.org/engineering/crossings-overpasses/)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Anciaes, P.R. and Jones, P., "Estimating preferences for different types of pedestrian crossing facilities," *Transportation Research Part F* 52 (2018), pp. 222 to 237.](https://discovery.ucl.ac.uk/id/eprint/10040652/)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R203.7, R302.4, and R407.](https://www.access-board.gov/prowag/complete.html)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual* M 22-01 (November 2026), Section 1510.16, "Pedestrian Grade Separations (Structures)."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Montgomery County, Maryland, *Complete Streets Design Guide*, version 1.2 (2024), Chapter 6, Section 6.11, "Bikeways at Intersections," Freeway Ramps (p. 226).](https://montgomeryplanning.org/wp-content/uploads/2024/05/Montgomery-County-Complete-Streets-Design-Guide_v1.2.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [City of Boulder, Colorado, *Design and Construction Standards*, Chapter 2 (effective July 24, 2025), Sections 2.07(H) and 2.08(F).](https://bouldercolorado.gov/media/969/download)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [City of San Diego, *Street Design Manual* (2024 edition), Chapter 4, Section 4.3, "Sidewalks for Overpasses and Underpasses," pp. 4-17 to 4-19.](https://sandiego.gov/sites/default/files/2024-12/sdmu-ch4.pdf)
