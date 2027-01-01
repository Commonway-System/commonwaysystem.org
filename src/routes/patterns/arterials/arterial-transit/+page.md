---
title: Arterial Transit (BRT/LRT)
description: An Arterial where buses or trains have their own lanes for most of the route.
patternId: ART-ATR-04
status: recommended
date: 2026-08-29
image: /patterns/art-atr-04-arterial-transit-brt-lrt.jpeg
llms: An Arterial where buses or trains have their own lanes for most of the route. The transit lanes go in the center of the street, left turns across them are limited, and every station has a crossing with a signal.
---

<script>
  import viewerData from '$lib/data/street-configs/art-atr-04'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'

  const guidanceRows = [
    {
      label: 'When transit gets its own lanes',
      cells: [
        { summary: 'Judge by delay; no fixed minimum.', content: ['No fixed minimum. Judge by the delay people face, counting everyone on the bus. About 25 buses in the peak hour is the usual US manual figure.'] },
        { summary: 'Research guide: 25 buses in the peak hour.', content: ['No federal rule was found. A national research guide, written for transit agencies, says at least 25 buses in the peak hour.', { cite: 4 }] },
        { summary: 'Judge by total person delay.', content: ['Decide by how much transit runs and by total person delay. Car level of service alone isn\'t acceptable. No bus count is given.', { cite: 5 }] },
        { summary: 'City guide: no number.', content: ['City guide, Minneapolis: names streets for bus lanes in its transportation plan and considers others case by case.', { cite: 6 }] },
        { summary: 'Utrecht: not realistic for one line at about 8 an hour.', content: ['The province of Utrecht calls separate bus infrastructure not realistic for a single line running up to eight times an hour each way.', { cite: 7 }] },
      ],
    },
    {
      label: 'Where the lanes go',
      cells: [
        { summary: 'The center. Side lanes are the exception.', content: ['The center of the street. Side lanes only along a park, waterfront or rail line with few driveways, or as a first step before a center rebuild. Never against the traffic.'] },
        { summary: 'No preference.', content: ['No preference. The federal sign manual sorts light rail into exclusive, semi-exclusive and mixed-use alignments, without ranking them.', { cite: 8 }] },
        { summary: 'Center on very large streets; side in some cases.', content: ['Center transitways suit very large streets with frequent service.', { cite: 2 }, ' Side lanes are preferable where the places people go lean to one side.', { cite: 9 }] },
        { summary: 'City guide: curb, other lane or center.', content: ['City guide, Minneapolis: bus lanes can run along the curb, in another lane or in the center.', { cite: 6 }] },
        { summary: 'Utrecht: center or side.', content: ['Utrecht uses both. Center lanes avoid merging and right-turning cars. Side lanes fit more easily at many intersections.', { cite: 10 }] },
      ],
    },
    {
      label: 'Transit lane width',
      cells: [
        { summary: '11 ft; 12 ft where the bus has no buffer.', content: ['11 ft for buses. 12 ft where the lane runs right against a curb or barrier, or beside a bus coming the other way, with no buffer between them, and where the speed limit is 50 mph or more. Where there is room for a buffer, add that before widening the lane. For rail, the operator sets the width.'] },
        { summary: 'Texas: 12 ft best, 11 ft at least.', content: ['State example, Texas: ideally at least 12 ft, and no less than 11.', { cite: 11 }] },
        { summary: '11 to 12 ft, with buffers preferred.', content: ['11 to 12 ft along a curb or beside a bus coming the other way. Buffers are better than wider lanes.', { cite: 12 }] },
        { summary: 'City guide: 11 ft; at the curb, 10 ft plus a 2 ft gutter.', content: ['City guide, Minneapolis: typically 11 ft, or 10 ft plus a 2 ft gutter along the curb.', { cite: 6 }] },
        { summary: 'Utrecht: 3.3 m one-way; 7 m two-way.', content: ['Utrecht: 3.3 m (10.8 ft) for one direction. For both directions side by side, 7 m (23 ft) at 30 km/h (19 mph) and 7.1 m at 50 km/h (31 mph).', { cite: 10 }] },
      ],
    },
    {
      label: 'Traffic crossing the lanes',
      cells: [
        { summary: 'Few left turns, each with its own signal phase.', content: ['Limit left turns across the lanes. Each one that stays gets its own signal phase.'] },
        { summary: 'Separate phases and turn limits named as tools.', content: ['The federal sign manual names separate signal phases and limits on car movements as ways to put light rail first.', { cite: 13 }] },
        { summary: 'Banned, or own lane and phase.', content: ['Left turns are banned, or have their own lanes and signal phases.', { cite: 2 }] },
        { summary: 'Not specified.', content: ['Not specified in the Minneapolis guide\'s bus lane pages.', { cite: 6 }] },
        { summary: 'Utrecht: as few crossings as possible.', content: ['Utrecht: other traffic crosses the transit lanes as little as possible.', { cite: 10 }] },
      ],
    },
    {
      label: 'Getting to the station',
      cells: [
        { summary: 'A crossing with a signal at every station.', content: ['Every station has a crossing with a signal.'] },
        { summary: 'Stops must be accessible.', content: ['Stops must have an accessible boarding area or platform, joined to the sidewalk by an accessible route.', { cite: 14 }] },
        { summary: 'Accessible islands with controlled crossings.', content: ['Stations in the median need accessible boarding islands and controlled crossings.', { cite: 2 }] },
        { summary: 'City guide: clear space for boarding and walking.', content: ['City guide, Minneapolis: at each rapid bus station, an 8 by 5 ft clear space at the front door and at least 6 ft clear for people walking past.', { cite: 15 }] },
        { summary: 'Utrecht: marked crossings that work for wheelchairs and strollers.', content: ['Utrecht: crossing places are clearly marked and laid out for disabled people and strollers.', { cite: 10 }] },
      ],
    },
    {
      label: 'Signals',
      cells: [
        { summary: 'Transit first. The walk phase stays.', content: ['Transit goes first. The walk phase, sound and vibration stay in every cycle.'] },
        { summary: 'Priority allowed for light rail.', content: ['Where light rail shares the street, signal priority may be used if a team of the road and transit agencies decides so.', { cite: 8 }] },
        { summary: 'Priority always.', content: ['Signal priority should always be part of bus rapid transit and light rail.', { cite: 9 }] },
        { summary: 'City guide: bus lanes usually come with priority.', content: ['City guide, Minneapolis: bus lanes should typically come with signal priority and queue jumps.', { cite: 6 }] },
        { summary: 'Some use roundabouts instead.', content: ['On one boulevard in Amersfoort, buses have their own lanes between roundabouts and join the cars to go through them.', { cite: 7 }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'A protected lane each side, never in the transit lanes.', content: ['A 7 ft one-way protected lane on each side, next to the sidewalk. Never in the transit lanes.'] },
        { summary: 'Not specified.', content: ['Not specified in the federal sources read for this page.'] },
        { summary: 'Raised bike lanes both sides; no bikes in a center transitway.', content: ['Raised bike lanes on both sides of a transit corridor.', { cite: 9 }, ' Bikes aren\'t allowed in a center transitway.', { cite: 2 }] },
        { summary: 'City guide: Washington, DC, allows shared bus and bike lanes.', content: ['City guide, Washington, DC: includes a shared bike and transit lane, painted red.', { cite: 16 }, ' This is a precedent the Commonway System doesn\'t follow.'] },
        { summary: 'Amsterdam: one-way paths behind parking.', content: ['No Dutch rule was read. One Amsterdam design draws a 2.5 m (8.2 ft) one-way bike path on each side of a street with tram and bus lanes.', { cite: 31 }] },
      ],
    },
  ]
</script>

An Arterial where buses or trains have their own lanes for most of the route. Any gaps are short and away from the worst traffic.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="arterial" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case. Undeveloped and Rural are unlikely pairings.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[40, 35, 30]} stacked>
Follows the Arterial baseline: 40 mph at Compact, 35 at Urban and 30 at Core. Transit gets priority through its own lanes and signals, not through a higher speed.

</SpeedLimitSection>
<ModalHierarchySection classification="arterial" rows={[{ tiers: ['transit', 'pedestrian', 'bicycle', 'vehicle', 'freight'] }]}>
Follows the Arterial base order, which already puts transit first. This pattern builds that order into the street.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column comes first: it is the answer. The other four show the sources it was built from, and where they differ.

<GuidanceTable rows={guidanceRows} caption="Arterial Transit design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, city guides, and Dutch practice" />

## Design notes

Car lanes, medians, driveways, parking and trees follow [Default](/patterns/arterials/default/) <IdPill id="ART-DEF-01" />. The normal street has one general lane each way, and two each way is the most.

### What counts

An Arterial with ordinary buses is a [Default](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> with good stops, not this pattern. Here, transit has its own lanes for most of the route. Federal law uses a similar test for one of its two types of bus rapid transit project: most of the route has its own space, at least at peak times.<Citation index={1} />

### Center or side

Center lanes stay clear of driveways, right turns, deliveries and parked cars, and they turn the middle of the street into a place to stop halfway. That second part matters most.

A study of bus corridors, mostly in Latin America, found that the center position by itself made no clear difference to crashes in Mexico City. What went with fewer crashes was the rest of the rebuild: a median, shorter crossings, fewer lanes and simpler intersections.<Citation index={3} /> So a center lane without those changes isn't enough.

Lanes running against the traffic did worst. In Mexico City they went with 55% more vehicle crashes and 39% more pedestrian crashes.<Citation index={3} />

### Widths in the drawing

The drawing's normal street has one 10 ft general lane each way between the planted strip and the station median. Beside that lane is a 4 ft paved edge with a low, sloped curb that fire trucks can drive onto, so 14 ft is clear in all. It needs the fire department's written agreement, and 20 ft clear where local code says so. The 14 ft is San Francisco's figure for side lanes,<Citation index={32} /> and using it on an Arterial is the Commonway System's own choice.

Some agencies build wider than this pattern. Montgomery County, Maryland asks for bus lanes of at least 12 ft, 13 desired, and a station median of at least 12 ft, 14 desired.<Citation index={33} /> The drawing shows buses. For rail, the operator sets the widths.

### Left turns

Drivers turning left across the lanes are the main hazard, because the bus or train comes from behind them. The same study found that each left turn allowed at an intersection may raise crashes by more than 30 percent. That figure comes from Mexico City.<Citation index={3} /> Along Martin Luther King Jr. Way in Seattle, every early crash between a train and a vehicle involved an illegal turn.<Citation index={17} />

### Signals, not roundabouts

Two big streets normally meet at a roundabout. A transit line in its own lanes through the middle is a named exception, and gets a [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> laid out as a [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" />. This is also the one place where transit goes ahead of people walking. In Florida, giving buses signal priority on 41 corridors went with 12% fewer crashes.<Citation index={18} />

### People walking

Riders are safest on the bus and most at risk on the way to it. On the corridors in that study, people walking were in 7% of reported crashes and were more than half of those killed.<Citation index={3} /> Many cross between intersections, often near a station.

- **Crossings:** one with a signal at every station. Other crossings follow [Midblock Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" />.
- **Refuge:** a place to wait in the median, sized as on [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" />.
- **Platforms:** see [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" /> for height. Where the lanes run along the side, the bike lane passes behind a [Transit Boarding Island](/patterns/elements/transit-boarding-island/) <IdPill id="ELM-TBI-41" />.

### Station spacing

Buses in their own lanes stop a quarter to half a mile apart, closer together in Core and Urban places. NACTO gives that range for rapid service,<Citation index={19} /> and the Minneapolis–Saint Paul region uses it for rapid buses on arterials.<Citation index={20} /> A stop can sit outside that range where hills, a hospital, a school or many older or disabled riders call for it, or where there is no safe way to cross. Those exceptions are the Commonway System's own.

For rail, the transit agency decides. As one example, light rail in the Minneapolis–Saint Paul region averages one mile between stations outside its two downtowns.<Citation index={20} /> [Transit Alignment Corridor](/patterns/corridors/transit-alignment-corridor/) <IdPill id="CDR-TAC-06" /> covers planning the whole line.

### What the evidence shows

US results are few and come from whole-street rebuilds, so no one change gets the credit.

- **Boston, Columbus Avenue:** in the two years after center bus lanes opened, injuries fell 7% more than on similar city streets. Riders save 3 to 4 minutes over three quarters of a mile, and drivers lose 20 to 40 seconds.<Citation index={21} />
- **San Francisco, Van Ness Avenue:** crashes fell 33%, and crashes involving transit 82%. Fewer car lanes, median refuges and left-turn limits came at the same time.<Citation index={22} />
- **Seattle, light rail:** crashes on the corridor fell from 327 a year to 134.<Citation index={17} /> The period after opening was short.
- **Abroad, results vary.** Crashes fell 46% on one rebuilt bus corridor in Guadalajara, Mexico. In Delhi, India, deaths rose at first, and a busway street in Belo Horizonte, Brazil, still had the most crashes in its city.<Citation index={3} />
- **A caution on rail:** trains kept apart by curbs and fences crash less often, but run faster, and more of those crashes kill someone.<Citation index={17} />

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its transit lanes, sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (an Arterial with ordinary buses)
- [Collector Transit](/patterns/collectors/collector-transit/) <IdPill id="COL-CTR-05" /> (what a Collector looks like when it has transit)
- [Local Transit](/patterns/local-streets/local-transit/) <IdPill id="LOC-LTR-10" /> (what a Local street looks like when it has transit)
- [Transit Alignment Corridor](/patterns/corridors/transit-alignment-corridor/) <IdPill id="CDR-TAC-06" /> (the whole line, and the homes and jobs around it)
- [Freeway-scale Transit (Commuter / Heavy Rail)](/patterns/freeways/freeway-transit/) <IdPill id="FRE-FTR-04" /> (rail on its own right of way)
- [Bus Lane](/patterns/elements/bus-lane/) <IdPill id="ELM-BSL-47" /> (the lane itself: width, hours and enforcement)
- [Transit Signal Priority](/patterns/elements/transit-signal-priority/) <IdPill id="ELM-TSP-48" /> (keeps buses and trains from waiting at signals)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Transit priority lane retrofit](/retrofits/corridor/transit-priority-lane-retrofit/) <IdPill id="RFT-CDR-06" />
- [Freeway removal](/retrofits/network/freeway-removal/) <IdPill id="RFT-NET-05" /> (where a city freeway comes out)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [49 U.S.C. § 5309(a), definitions of bus rapid transit projects.](https://www.law.cornell.edu/uscode/text/49/5309)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Center Transitway."](https://nacto.org/publication/transit-street-design-guide/transit-lanes-transitways/transitways/center-transitway/)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [EMBARQ, *Traffic Safety on Bus Corridors*, pilot version (2012), pages 8, 11 to 13 and 30.](https://libraryarchives.metro.net/DPGTL/harvested/2012-Traffic-safety-on-bus-corridors.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Transportation Research Board, TCRP Report 118, *Bus Rapid Transit Practitioner's Guide* (2007), Chapter 4, arterial bus lanes.](https://nap.nationalacademies.org/catalog/23172)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Transit Lanes."](https://nacto.org/publication/transit-street-design-guide/transit-lanes-transitways/transit-lanes/)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Bus-only Lanes" (city guide).](https://sdg.minneapolismn.gov/design-guidance-roadways-bus-only-lanes.html)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Province of Utrecht and Goudappel, *Aan de slag met OV: Realisatie OV-infrastructuur* (2022), pages 60 and 76 (in Dutch).](https://www.provincie-utrecht.nl/media/7217)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 8A.02, "Highway-LRT Grade Crossings."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Transit Corridor."](https://nacto.org/publication/urban-street-design-guide/streets/transit-corridor/)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [City of Utrecht, *Handboek Openbare Ruimte*, principles for high-quality transit lanes, PDF pages 38 to 44 (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [Texas DOT, *Roadway Design Manual*, Chapter 22, Section 22.3.](https://www.txdot.gov/manuals/des/rdw/chapter-22-transit/22-3-roadway-design.html)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Vehicle Widths & Buffers."](https://nacto.org/publication/transit-street-design-guide/transit-lanes-transitways/lane-design-controls/vehicle-widths-buffers/)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 8A.04, "Traffic Control Systems at Highway-LRT Grade Crossings."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R210 and R309, transit stops.](https://www.access-board.gov/prowag/complete.html)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Bus Rapid Transit Stations" (city guide).](https://sdg.minneapolismn.gov/design-guidance-transit-stops-bus-rapid-transit-stations.html)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [District Department of Transportation (Washington, DC), *Bicycle Facility Design Guide*, Version 2 (2020), Section 3.1.6, "Shared Bicycle/Transit Lanes" (city guide).](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="evidence" /> [Sound Transit, *East Link Project Final EIS*, Appendix E, "National Research Safety Statistics on Light Rail" (July 2011).](https://www.soundtransit.org/sites/default/files/documents/pdf/projects/eastlink/eis_2011/18_apph1_appe_nationalresearchsafetystatisticsonlightrail.pdf) The national figures come from TCRP Reports 17 and 69, which were not read.
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, study 662, M. S. Ali et al., "Quantifying the Safety Benefits of Transit Signal Priority Using Full Bayes Before–After Study," 2022.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=662) Only the abstract was read.
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "From Stops to Stations."](https://nacto.org/publication/transit-street-design-guide/transit-system-strategies/network-strategies/from-stops-to-stations/)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [Metropolitan Council, *Regional Transitway Guidelines*, Chapter 3, Table 3-1.](https://metrocouncil.org/Transportation/Publications-And-Resources/Regional-Transitway-Guidelines-Chapter-3-Station-S.aspx)
21. <span id="ref-21"></span><EvidenceChip tier="evidence" /> [City of Boston, "Center Running Bus Lanes & Street Safety: Columbus Avenue Case Study" (March 2025).](https://www.boston.gov/sites/default/files/file/2025/09/_Columbus%20Ave%20bus%20lanes%20crash%20analysis_0.pdf)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [Insurance Institute for Highway Safety, "Transit-only lanes in San Francisco," case study (July 2026).](https://www.iihs.org/media/56cc0420-87e6-4486-a4e6-b4e09e7b92d5/8pqXXw/misc/30x30/Case%20studies%20page/PDFs/San-Francisco.pdf) The city's own crash study was not read.
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [Utah Transit Authority, *Design Criteria Manual*, R1 (October 2024), Chapters 3 and 8.](https://www.rideuta.com/-/media/Files/Doing-Business/Design-Info/UTA_Design_Criteria_Manual_R1_2024_10_01.pdf)
24. <span id="ref-24"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 210, "Arterials and Collectors" (January 2026), Tables 210.2.1 and 210.7.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm210arterialscollectors.pdf)
25. <span id="ref-25"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 222, "Pedestrian Facilities" (January 2026), Table 222.2.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm222peds.pdf)
26. <span id="ref-26"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 223, "Bicycle Facilities" (January 2026), Section 223.2.1.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm223bikes.pdf)
27. <span id="ref-27"></span><EvidenceChip tier="precedent" /> [Los Angeles County Metro, *BRT Design Guidelines* (November 2020), Figure 10 and station dimensions.](https://www.metro.net/documents/2025/01/nov_2020_brtvp-design-manualpdf/)
28. <span id="ref-28"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Lane Width."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
29. <span id="ref-29"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Designing Protected Bike Lanes."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/designing-protected-bike-lanes/)
30. <span id="ref-30"></span><EvidenceChip tier="precedent" /> [City of Raleigh, Unified Development Ordinance, Section 8.5.6, "Busway 2-Lane" (city code).](https://udo.raleighnc.gov/sec-856-major-streets)
31. <span id="ref-31"></span><EvidenceChip tier="precedent" /> [City of Amsterdam, *Reconstructie Amstelveenseweg, Dwarsprofielen 1 t/m 4*, final design (March 27, 2018), profile 3, in Dutch.](https://repository.officiele-overheidspublicaties.nl/externebijlagen/exb-2018-52445/currentItem)
32. <span id="ref-32"></span><EvidenceChip tier="precedent" /> [City of San Francisco, *Better Streets Plan*, "Multi-way Boulevards" (city guide, archived).](https://sfbetterstreets.org/design-guidelines/street-types/multi-way-boulevards/)
33. <span id="ref-33"></span><EvidenceChip tier="precedent" /> [Montgomery County (Maryland) DOT, *Flash BRT Guidelines* (February 2024), Table 3.1 and the exclusive lane guidelines.](https://montgomerycountymd.gov/dot-dte/Resources/Files/Standards/MCDOT%20FLASH%20BRT%20Guidelines.pdf)
