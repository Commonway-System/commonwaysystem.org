---
title: Festival Street
description: A Local street built to close to cars for regular events and to work as an ordinary street the rest of the time.
patternId: LOC-FES-08
status: situational
date: 2026-08-29
image: /patterns/loc-fes-08-festival-street.png
llms: A Local street built to close to cars for regular events and to work as an ordinary street the rest of the time. When open, 15 mph without curbs and 20 mph with them.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/loc-fes-08'

  const guidanceRows = [
    {
      label: 'Speed when open',
      cells: [
        { summary: '15 mph without curbs, 20 mph with them.', content: ['15 mph on a street without curbs, 20 mph on a street with them, designed and posted.'] },
        { summary: '5 to 15 mph on shared streets.', content: ['FHWA: shared streets are generally designed for 5 to 15 mph.', { cite: 1 }, { note: ' No federal figure for a festival street was found.' }] },
        { summary: 'Typically 10 mph or less.', content: ['Groups festival streets with other shared spaces, typically at 10 mph or less.', { cite: 2 }] },
        { summary: 'County guide: 10 to 15 mph.', content: ['County guide, Montgomery County, Maryland: 10 to 15 mph on curbless streets, the type it also calls festival streets.', { cite: 3 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched for festival streets.' }] },
      ],
    },
    {
      label: 'Roadway and fire lane',
      cells: [
        { summary: '20 ft clear, during events too.', content: ['20 ft clear. It is the roadway on ordinary days and the fire lane during events, free of stalls, tents, cables and stages.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched as a federal rule. See Default (Standard Local Street) for the model fire code and state examples.' }] },
        { summary: 'None for festival streets; a shared street is drawn 30 ft wide.', content: ['The pages read give no width for a festival street.', { cite: 2 }, ' The closest drawing, the Commercial Shared Street, is 30 ft wide with a 22 ft shared way.', { cite: 14 }] },
        { summary: 'County guide: 20 ft. City guide: 20 ft for fire access.', content: ['County guide, Montgomery County, Maryland: 20 ft by default and 18 ft at least for two-way traffic.', { cite: 3 }, ' City guide, San Diego: at least 20 ft unobstructed for fire access.', { cite: 4 }] },
        { summary: 'Regional example: 4.5 m (14.8 ft).', content: ['Regional example, Groningen: emergency services need a way through an event at least 4.5 m (14.8 ft) wide, with 3.25 m (10.7 ft) of it paved, and 4.2 m (13.8 ft) high.', { cite: 5 }] },
      ],
    },
    {
      label: 'Walking space and its edge',
      cells: [
        { summary: 'At least 6 ft along the buildings, with an edge people can detect.', content: ['A clear path at least 6 ft wide along the buildings, open on event days too. On a curbless street its edge can be felt and seen. During an event, 10 ft stalls take the 6 ft furniture strip and 4 ft of a 10 ft path, leaving 6 ft clear behind them. The stalls cover the edge, so nothing may stand in the path.'] },
        { summary: 'Keep an accessible route open during events.', content: ['FHWA: keep an accessible path at all times, ideally the same one on event days and ordinary days.', { cite: 1 }, ' PROWAG covers temporary facilities as well as permanent ones.', { cite: 6 }] },
        { summary: 'Edges people can detect.', content: ['Shared spaces need detectable edges for blind people.', { cite: 2 }] },
        { summary: 'County guide: 10 ft, 6 ft at least.', content: ['County guide, Montgomery County, Maryland: 10 ft by default and 6 ft at least on each side. Planters, trees, furniture or a 2 in sloping curb mark the edge. Warning strips mark crossings only.', { cite: 3 }] },
        { summary: 'Local fair rule: 1 m (3.3 ft) behind stalls.', content: ['Local rule, Noord-Beveland, for street fairs on any street: at least 1 m (3.3 ft) stays clear between the backs of the stalls and the buildings, and at least 3.5 m (11.5 ft) between facing awnings, kept for emergency crews.', { cite: 15 }, { note: ' No rule for a street built for events was found.' }] },
      ],
    },
    {
      label: 'Barriers at the ends',
      cells: [
        { summary: 'Removable barriers, planned as part of the street.', content: ['Sockets for removable posts or another built-in barrier at both ends, a trained crew, and access for the fire department.'] },
        { summary: 'Size and anchor them for impact.', content: ['The federal security agency says there is no one-size-fits-all answer. Posts, planters and barricades must be the right size, anchored, and reinforced against impact, and each site is assessed before an event.', { cite: 7 }] },
        { summary: 'A removable barrier is essential.', content: ['A removable barrier or traffic control device is the critical element. Police are not always needed.', { cite: 8 }] },
        { summary: 'County guide: removable posts.', content: ['County guide, Montgomery County, Maryland: elements such as removable posts can support the festival function.', { cite: 3 }] },
        { summary: 'Regional example: quick and easy to remove.', content: ['Regional example, Groningen: fences or other obstacles blocking a through route must be quick and easy to remove.', { cite: 5 }] },
      ],
    },
    {
      label: 'Approval and detours',
      cells: [
        { summary: 'A set calendar, one manager and a signed detour.', content: ['A published calendar, one named manager, and signed detours for people walking, biking, driving and taking the bus.'] },
        { summary: 'An approved traffic plan with accessible routes.', content: ['The federal sign manual: a temporary traffic plan should be approved by the agency in charge of the road and keep accessible walking routes continuous.', { cite: 9 }, ' PROWAG: a closed walking route or accessible bus stop needs an accessible alternate.', { cite: 6 }] },
        { summary: 'A regular sign; deliveries morning and evening.', content: ['A regulatory sign for regular closures, with loading in the morning and evening.', { cite: 8 }] },
        { summary: 'City guide: one application a year.', content: ['City guide, Seattle: one application and fee a year covers a set schedule of closures.', { cite: 10 }] },
        { summary: 'Regional example: make closures known.', content: ['Regional example, Groningen: road closures are announced, and crowds must not block emergency routes.', { cite: 5 }] },
      ],
    },
  ]
</script>

A Local street built to close to cars for regular events and to work as an ordinary street the rest of the time.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

In Compact places, it fits a small-town center that already closes the street regularly, such as for a weekly market. A town with a few events a year can close an ordinary street with a permit instead. Undeveloped, Rural, and Suburban are unlikely pairings.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[15, 20]}>
Closed to cars during events. The rest of the time, the limit is 15 mph on a street without curbs and 20 mph on a street with them.

Where state law doesn't allow a 15 mph limit, design the street for 15 mph anyway, post the lowest limit the law allows, add an advisory sign showing 15 mph, and ask the state to allow the lower limit.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ label: 'During events:', tiers: ['pedestrian', 'bicycle'] }, { label: 'Off-hours:', tiers: ['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight'] }]}>
Two orders, by time of day. During events, people walking have the street, and people biking walk their bikes or take a detour. The rest of the time, the usual Local order applies.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column comes first: it is the answer. The other columns show the sources behind it, with city, county and regional guides labeled as such.

<GuidanceTable rows={guidanceRows} caption="Festival Street design guidance by source, from the Commonway System answer through federal guidance, NACTO, city and county guides, and Dutch practice" />

## Design notes

### A permit first, then a rebuild

The name covers two things. In Seattle a festival street is a permit: an ordinary street approved in advance for repeat closures. That permit doesn't cover vending or events expected to draw more than 300 people.<Citation index={10} /> Montgomery County, Maryland, uses the name for a design: a curbless street with removable barriers.<Citation index={3} />

This pattern is the design. The permit is a good first step: movable barriers on an ordinary street show whether the events come before money goes into a rebuild. A street built this way suits a place with regular events and someone to run them. If it ends up closed most days, it is really a [Pedestrian Street](/patterns/local-streets/pedestrian-plaza/) <IdPill id="LOC-PED-09" />.

### With or without curbs

Curbless is preferred: a level surface has no step to trip on in a crowd and works the same on both kinds of day. Curbs are allowed. On ordinary days a curbless Festival Street isn't a shared street. People walk in their own space and cross at crossings, so a blind person needs an edge to follow. [Living Street](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" /> covers how to make one.

### Biking during an event

People walk their bikes through, or take a signed detour that is short and safe enough for a child to ride. Bike parking goes at each entrance. Anyone using a bike or trike as a mobility aid may ride through slowly. NACTO is looser: riding may be allowed, depending on crowds and width.<Citation index={8} />

### Closing the ends safely

A light barricade tells drivers to stop. It doesn't stop a vehicle. In 2021 a driver went through temporary barricades into a parade in Waukesha, Wisconsin; five people died and 62 were hurt.<Citation index={7} /> Barriers for large crowds need to be rated for the vehicle and speed they may face. See [Bollard](/patterns/elements/bollard/) <IdPill id="ELM-BOL-25" />.

### Buses and tables

Regular bus routes are best kept off a street that closes often, since every closure moves the stops. Where tables are set out, at least 5% in each group, and never fewer than one, are accessible.<Citation index={6} />

### What the evidence shows

No study was found of crashes, sales or use on a street rebuilt for festivals.

- **Closest on sales:** on New York streets closed to cars during the pandemic, restaurants and bars averaged 19% above their earlier sales, while nearby streets were 29% below. It covers restaurants and bars only, on five streets, and comes from the city agency that runs the program.<Citation index={11} />
- **Against a rebuild:** Argyle Street in Chicago cost $4.8 million for four blocks. Night market visitors liked the new street, but said it didn't influence their decision to come.<Citation index={12} />

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its walking space, fire lane and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Pedestrian Street](/patterns/local-streets/pedestrian-plaza/) <IdPill id="LOC-PED-09" /> (the permanent version)
- [School Street](/patterns/local-streets/school-street/) <IdPill id="LOC-SCH-11" /> (closes for short periods on school days)
- [Living Street / Woonerf](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" /> (often curbless too, but people and cars mix every day)
- [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> (a block with regular events can be built as a Festival Street)
- [Bollard](/patterns/elements/bollard/) <IdPill id="ELM-BOL-25" /> (the closure points)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FHWA, *Accessible Shared Streets*, FHWA-HEP-17-096 (2017): curbless and shared streets (PDF pages 6 to 7), detectable edges (pages 14 to 21), comfort zones and gateways (pages 24 to 30).](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/accessible_shared_streets/fhwahep17096.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, "Shared Spaces," *Urban Bikeway Design Guide*, 3rd Edition (2025).](https://nacto.org/publication/urban-bikeway-design-guide/bikeways-on-low-speed-low-volume-streets/shared-spaces/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Montgomery County Planning (Maryland), *Curbless & Shared Streets Design Guide* (October 2024): street types and widths (PDF pages 29 to 37) and emergency access (pages 56 to 57).](https://montgomeryplanning.org/wp-content/uploads/2024/10/241022_Shared-Streets_Final.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of San Diego, *Street Design Manual*, Chapter 5, fire access.](https://sandiego.gov/sites/default/files/2024-12/sdmu-ch5.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Veiligheidsregio Groningen (regional fire and safety service), *Organiseren van een brandveilig evenement*, page 6 (in Dutch).](https://veiligheidsregiogroningen.nl/app/uploads/2023/11/VRG-BRW-Evenementen.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R201.2 (temporary facilities), Section R204 (alternate routes and stops) and Section R209.4 (tables).](https://www.access-board.gov/prowag/complete.html)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Cybersecurity and Infrastructure Security Agency, *Vehicle Ramming Action Guide* (December 2024).](https://cisa.gov/sites/default/files/2024-12/CISA_Vehicle_Ramming_Action_Guide_20241205_508.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [NACTO, "Temporary Street Closures," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/interim-design-strategies/temporary-street-closures/)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 6B.01, "Temporary Traffic Control Plans."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [City of Seattle, *Right-of-Way Improvements Manual*, Section 5.2, "Festival Streets," which cites Seattle Municipal Code 11.14.203.](https://streetsillustrated.seattle.gov/urban-design/public-space/festival-streets/)
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [New York City DOT, *Streets for Recovery: The Economic Benefits of the NYC Open Streets Program* (2022), PDF pages 4 and 8.](https://www.nyc.gov/html/dot/downloads/pdf/streets-for-recovery.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Shared Streets Study*: traffic volume (PDF page 9) and Argyle Street, Chicago (pages 22 to 23).](https://www.minneapolismn.gov/media/-www-content-assets/documents/Shared-Streets-Study.pdf) Its facts about other cities come from interviews with their staff.
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [New Jersey DOT and Pennsylvania DOT, *Smart Transportation Guidebook* (March 2008), PDF page 46 (main street dimensions).](https://nj.gov/transportation/community/mobility/pdf/smarttransportationguidebook2008.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [NACTO, "Commercial Shared Street," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/streets/commercial-shared-street/)
15. <span id="ref-15"></span><EvidenceChip tier="legal" /> [Gemeente Noord-Beveland, *Voorschriftenbijlagen voor het houden van braderieën in de buitenlucht* (2016), Article 1, PDF page 2 (in Dutch).](https://www.noord-beveland.nl/sites/noord_beveland/files/2021-06/Voorschriftenbijlagen%20voor%20het%20houden%20van%20braderiee%CC%88n%20in%20de%20buitenlucht.pdf)
