---
title: Midblock Pedestrian Crossing
description: A marked place to cross the street between intersections, used where the next safe crossing is too far away to walk to. What it needs depends on the street's speed, lanes and traffic.
patternId: INT-MPC-08
status: recommended
date: 2026-08-29
image: /patterns/int-mpc-08-midblock-crossing.png
llms: A marked place to cross the street between intersections, used where the next safe crossing is too far away to walk to. What it needs depends on speed, lanes and traffic. Paint alone is never enough across four or more lanes, and at 40 mph or more the crossing needs a red light, a roundabout or an underpass.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-mpc-08'

  const guidanceRows = [
    {
      label: 'When to add one',
      cells: [
        { summary: 'Where people want to cross and the next safe crossing is a real detour.', content: ['Where people already cross or would like to: bus stops, shops, schools, parks and trails, or wherever the spacing below isn\'t met.'] },
        { summary: 'After an engineering study.', content: ['A study should come before a new marked crosswalk without a signal or stop sign. It looks at lanes, median, speed, traffic, lighting, bus stops, the distance to other crossings and who is crossing.', { cite: 1 }, ' State example, Washington: long blocks with many people crossing, clear sight lines and community support.', { cite: 6 }] },
        { summary: 'On routes people clearly want to walk.', content: ['At stops, parks, building entrances and other places people head for. Count the people who would cross if they could, not only those who do.', { cite: 3 }] },
        { summary: 'County guide: past the spacing limit, or at a busy destination.', content: ['Montgomery County, Maryland: where crossings are further apart than its limits, or where a major destination or bus stop draws people across.', { cite: 5 }] },
        { summary: 'Town example: over 100 people a day, none within 100 m.', content: ['The town of Leudal marks a zebra crossing where more than 100 people a day cross, or 50 children or older people, and no other crossing is within 100 m (328 ft). Exceptions need a reason.', { cite: 7 }] },
      ],
    },
    {
      label: 'Distance between safe crossings',
      cells: [
        { summary: '300 ft in Core and Urban, 400 in Compact, 600 in Suburban near destinations.', content: ['The most on Collectors, Arterials and Main Streets: 300 ft in Core and Urban places, 400 ft in Compact, and 600 ft in Suburban near stops, shops, schools and parks. Rural has no number: put them at bus stops, trails and village centers.'] },
        { summary: 'Not specified.', content: ['No number. Distance to other crossings is one of the things a study considers.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['Its midblock crossing page gives no spacing.', { cite: 3 }] },
        { summary: 'County guide: 400 ft downtown to 1,600 ft on a boulevard.', content: ['Montgomery County targets: 400 ft on downtown and town center streets, 600 ft on town center boulevards, 600 to 1,200 ft on neighborhood connectors and 800 to 1,600 ft on boulevards. At 30 mph or more, only a signal, hybrid beacon, all-way stop or separate level counts.', { cite: 5 }] },
        { summary: 'No maximum found.', content: ['Leudal\'s 100 m (328 ft) works the other way: it is how close another crossing can be before a new one isn\'t needed.', { cite: 7 }] },
      ],
    },
    {
      label: 'Two or three lanes, 35 mph or less',
      cells: [
        { summary: 'Markings, light and clear corners, plus what speed and traffic call for.', content: ['Follows the FHWA table. See "What each street needs" below.'] },
        { summary: 'A raised crosswalk up to 30 mph and 9,000 vehicles a day; beacons above.', content: ['High-visibility markings, lighting, signs and no parking next to the crossing are always considered. A raised crosswalk is listed at 30 mph or less and under 9,000 vehicles a day. An island is listed on two lanes, and on three without a median. Beacons appear with more speed or traffic.', { cite: 2 }] },
        { summary: 'An island; raised near parks, schools and waterfronts.', content: ['Always marked, with parking kept back and an island to cross in two stages. Raised at parks, schools and waterfronts.', { cite: 3 }, ' A red light where drivers don\'t yield, or above 30 to 35 mph on two undivided lanes.', { cite: 4 }] },
        { summary: 'County guide: follows the FHWA table.', content: ['Montgomery County: signs and other measures from the FHWA guide, lighting, and curb extensions where there is a parking lane.', { cite: 5 }] },
        { summary: 'Zebra, preferably with a raised table or other speed reducer.', content: ['On 30 km/h (19 mph) distributor roads, a zebra or other marking, preferably with something that slows drivers, such as a raised table.', { cite: 8 }] },
      ],
    },
    {
      label: 'Four or more lanes',
      cells: [
        { summary: 'Never paint alone. Fewer lanes first, then a hybrid beacon.', content: ['Take lanes out first. Where they stay, use a hybrid beacon and an island. A flashing beacon is never enough by itself where people cross more than one lane going the same way.'] },
        { summary: 'More than paint above 12,000 vehicles a day, or 15,000 with a median.', content: ['The federal manual says to consider added measures at those volumes.', { cite: 1 }, ' FHWA\'s table never lists a raised crosswalk here. It lists yield signs and lines set back, islands, beacons and a road diet.', { cite: 2 }] },
        { summary: 'A red light over a flashing beacon.', content: ['Prefers a red light to a flashing beacon with more than one lane each way.', { cite: 4 }] },
        { summary: 'County guide: a hybrid beacon.', content: ['Montgomery County: a hybrid beacon with accessible push buttons wherever people cross more than one lane each way.', { cite: 5 }] },
        { summary: 'Town example: 5.5 m of crossing at most.', content: ['Leudal limits a zebra to 5.5 m (18 ft) of crossing, or 3.75 m (12.3 ft) for a single lane. It says there is no uniform national figure.', { cite: 7 }] },
      ],
    },
    {
      label: '40 mph or more',
      cells: [
        { summary: 'Always a red light, a roundabout or an underpass.', content: ['With any number of lanes. A hybrid beacon counts as a red light.'] },
        { summary: 'A hybrid beacon is always considered.', content: ['FHWA\'s table marks the hybrid beacon "always consider" in every case at 40 mph or more. It also lists flashing beacons on two lanes, and on three with a median, up to 15,000 vehicles a day.', { cite: 2 }] },
        { summary: 'A red light, from lower speeds.', content: ['Its advice to use red starts lower, above 30 to 35 mph on two undivided lanes.', { cite: 4 }] },
        { summary: 'County guide: follows the FHWA table.', content: ['Montgomery County points to the FHWA guide, and asks for a hybrid beacon with more than one lane each way.', { cite: 5 }] },
        { summary: 'No zebra on roads above 50 km/h.', content: ['National rules allow a zebra on 30 and 50 km/h (19 and 31 mph) roads in built-up areas. Outside them, only on 30 km/h roads where drivers already approach slowly.', { cite: 7 }] },
      ],
    },
    {
      label: 'Markings',
      cells: [
        { summary: 'High-visibility bars, at least 10 ft wide.', content: ['See ', { href: '/patterns/elements/crosswalk/', label: 'Crosswalk' }, '.'] },
        { summary: 'High-visibility; at least 6 ft wide, 8 ft at 40 mph or more.', content: ['High-visibility markings and warning signs should be used at every crosswalk between intersections. The minimum width is 6 ft, or 8 ft at 40 mph or more.', { cite: 1 }] },
        { summary: 'Always marked.', content: ['Always mark a midblock crossing.', { cite: 3 }] },
        { summary: 'County guide: ladder.', content: ['Montgomery County: ladder-style, high-visibility markings.', { cite: 5 }] },
        { summary: 'At least 4 m wide.', content: ['A zebra is at least 4 m (13 ft) wide, with stripes and gaps of 0.4 to 0.6 m (16 to 24 in).', { cite: 7 }] },
      ],
    },
    {
      label: 'Keeping the view clear',
      cells: [
        { summary: 'No parking within 20 ft, or 30 ft at 26 to 35 mph.', content: ['No parked cars within 20 ft of the crossing at 25 mph or less, or 30 ft at 26 to 35 mph. See ', { href: '/patterns/elements/curb-extension/', label: 'Curb Extension' }, '.'] },
        { summary: 'The same 20 and 30 ft; bus stops go past the crossing.', content: ['At least 20 ft at 25 mph or less and 30 ft at 26 to 35 mph, or curbs built out past the parked cars. Bus stops go past the crossing, not before it.', { cite: 2 }] },
        { summary: 'Parking kept back; stop lines 20 to 50 ft away.', content: ['Keep parking back from the crossing and set stop lines 20 to 50 ft before it. Bus stops go past it, so riders cross behind the bus.', { cite: 3 }] },
        { summary: 'County guide: curb extensions beside parking.', content: ['Montgomery County: curb extensions wherever there is a parking lane.', { cite: 5 }] },
        { summary: 'A clear view of 50 m on slow roads, 100 m on faster ones.', content: ['Leudal asks for a clear view of 50 m (164 ft) on 30 km/h roads and 100 m (328 ft) on 50 km/h distributor roads. Dutch law bans stopping within 5 m (16 ft) of a zebra.', { cite: 7 }] },
      ],
    },
  ]
</script>

A marked place to cross the street between intersections, used where the next safe crossing is too far away to walk to. What it needs depends on the street's speed, lanes and traffic.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Undeveloped and Rural are unlikely pairings.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. The Complete Streets column uses a county guide, because the coalition publishes no dimensions.

<GuidanceTable rows={guidanceRows} caption="Midblock crossing design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, a county guide, and Dutch practice" />

## Design notes

### Why paint alone isn't enough

A study of 1,000 marked crosswalks and 1,000 matched unmarked ones, none with a signal or stop sign, found that paint made no difference on two-lane roads. On roads with more lanes, above about 12,000 vehicles a day, crosswalks with paint and nothing else had more crashes. With a raised median, that started at about 15,000.<Citation index={9} />

The answer is a better crossing, not a missing one.

### What each street needs

These rules cover new and rebuilt streets. The starting point is FHWA's table for crossings without a signal or stop sign, which sorts streets by lanes, traffic and speed.<Citation index={2} />

| Street | What the crossing needs |
| --- | --- |
| Two or three lanes, 30 mph or less, under 9,000 vehicles a day | High-visibility markings, lighting and clear corners, usually on a [raised crosswalk](/patterns/elements/vertical-speed-control/) |
| Two or three lanes, 30 mph or less, 9,000 or more | The same, not raised, plus an [island](/patterns/elements/pedestrian-safety-island-refuge/). FHWA adds beacons on three lanes, and on two lanes above 15,000 |
| Two or three lanes, 35 mph | An island, and usually a [flashing beacon](/patterns/elements/rrfb/) or a [hybrid beacon](/patterns/elements/pedestrian-hybrid-beacon/). Above 15,000 on three lanes with no median, FHWA lists only the hybrid beacon |
| Four or more lanes, 35 mph or less | [Fewer lanes](/retrofits/corridor/four-to-three-lane-road-diet/) first. Where they stay, a hybrid beacon and an island |
| 40 mph or more, any lanes | A red light, a roundabout or an [underpass](/patterns/intersections/grade-separated-walk-bike-crossing/) |

Three lines are the Commonway System's own, and stricter than FHWA's:

- At 40 mph or more, always a red light, a roundabout or an underpass.
- Across four or more lanes, never paint alone.
- A flashing beacon is never enough by itself where people cross more than one lane going the same way.

Existing streets meet at least FHWA's table until they are rebuilt. Crossings at a [roundabout](/patterns/intersections/roundabout/) follow their own rules.

### Beacons and signals

A hybrid beacon shows drivers a red light only when someone is crossing. The Commonway System treats it as a crossing device, chosen with the rules above. The rule that a signal is a last resort doesn't apply to it. A full traffic signal between intersections still needs [written reasons](/patterns/intersections/signal/).

### How far apart

The spacing limits in the table are the Commonway System's own judgment. They count only safe crossings, ones that meet the rules above. A crosswalk painted across a fast five-lane road doesn't count.

### Straight or bent

A crossing goes straight across, island included. A straight path is the easiest to follow for someone who can't see it.

Some islands bend the path so people turn to face oncoming cars, a layout called a Danish offset. FHWA has called it highly effective, but that rests on two sites in Las Vegas where it was combined with bolder markings, yield lines and signs.<Citation index={10} /> No study of blind people using one was found.

The Commonway System allows it only under these limits of its own:

- On a wide road, at a crossing without a signal.
- On an island wide enough for wheelchairs, strollers and bikes to make the turn, with edges a blind person can follow.
- Never at a traffic signal, and never to save drivers time.

### For people who can't see the traffic

Crossings between intersections are hard for blind people. Without a signal, there may be no sound to say when it is safe to go.<Citation index={5} /> Every crossing has a [curb ramp](/patterns/elements/curb-ramp/) or a level surface at both ends, with [warning strips](/patterns/elements/detectable-warning-surface/). Montgomery County also suggests a ribbed strip across the sidewalk to help people find the crossing.<Citation index={5} />

### What the evidence shows

A study of about 1,000 sites in 14 American cities compared crossings with and without added treatments. Most were on busy city streets with several lanes. Crashes involving people walking were lower with each one:<Citation index={11} />

| Added treatment | Fewer crashes |
| --- | --- |
| Hybrid beacon | 55% |
| Flashing beacon | 47% |
| Raised median or island | 32% |
| Yield or stop lines set back, with signs | 25% |

The study couldn't say how the results change with lanes, traffic or speed. None of these treatments makes drivers stop every time.

## Related patterns

<div class="cw-links">

- [Crosswalk](/patterns/elements/crosswalk/) <IdPill id="ELM-CRW-08" /> (the markings, and why a crossing in use is never just erased)
- [Pedestrian Hybrid Beacon](/patterns/elements/pedestrian-hybrid-beacon/) <IdPill id="ELM-PHB-18" /> (a red light when someone crosses)
- [RRFB](/patterns/elements/rrfb/) <IdPill id="ELM-RRF-17" /> (a flashing warning, for shorter and slower crossings)
- [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> (a place to wait halfway)
- [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> (raised crosswalks, and where they fit)
- [Street Light](/patterns/elements/street-light/) <IdPill id="ELM-STL-26" /> (how to light a crossing)
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (where no street-level crossing can be made safe)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Safer crossing upgrade](/retrofits/intersection/safer-crossing-upgrade/) <IdPill id="RFT-INT-05" /> (how to get an existing crossing there, one step at a time)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 3C.02, "Application of Crosswalk Markings," and Section 3C.03, "Design of Crosswalk Markings."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072 (July 2018), Table 1 (page 16) and countermeasure descriptions (pages 18 to 21).](https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Midblock Crosswalks."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/midblock-crosswalks/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Red Indications."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/red-indications/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, Chapter 11, "Crosswalks," Section 11.4 and Table 13.](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01 (November 2026), Section 1510.10(3), "Midblock Crosswalks."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Municipality of Leudal, *Beleidskader zichtbare zebra's*, Gemeenteblad 2026 no. 156730 (April 2026, in Dutch), pages 3 to 5.](https://zoek.officielebekendmakingen.nl/gmb-2026-156730.pdf) The national rules and CROW advice were read here, not in the originals.
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023, in Dutch), provisional design features for 30 km/h distributor roads, PDF page 15, as published by the city of Amersfoort.](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Zegeer, C. et al., *Safety Effects of Marked Versus Unmarked Crosswalks at Uncontrolled Locations: Final Report and Recommended Guidelines*, FHWA-HRT-04-100 (2005).](https://www.fhwa.dot.gov/publications/research/safety/04100/04100.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [FHWA, "Evaluating Pedestrian Safety Countermeasures," *Public Roads* (March/April 2011), as reprinted by Cañon City, Colorado.](https://canoncity.org/DocumentCenter/View/519/Evaluating-Pedestrian-Safety-Countermeasures-PDF)
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [Zegeer, C. et al., *Development of Crash Modification Factors for Uncontrolled Pedestrian Crossing Treatments*, NCHRP Research Report 841 (2017), as recorded in FHWA's CMF Clearinghouse, study 487.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=487) The report itself was not read.
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R205, detectable warning surfaces, and Section R305.1.4, their size.](https://www.access-board.gov/prowag/complete.html)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [FHWA, *Informational Report on Lighting Design for Midblock Crosswalks*, FHWA-HRT-08-053 (2008).](https://www.fhwa.dot.gov/publications/research/safety/08053/08053.pdf)
