---
title: "Transit Hub / Station"
description: "A transit station or transfer center where several routes or kinds of transit meet, with the platforms, shelters, signs and bike parking designed as one place."
patternId: FAC-THS-03
status: recommended
date: 2026-08-31
image: /patterns/fac-ths-03-transit-hub.png
llms: "A transit station or transfer center where several routes or kinds of transit meet, with the platforms, shelters, signs and bike parking designed as one place. People walking are planned for first and park-and-ride last, with the farthest bus bay no more than about 500 ft from the station entrance."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-ths-03'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A transit station or transfer center where several routes or kinds of transit meet, with the platforms, shelters, signs and bike parking designed as one place.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

This page covers the layout for buses and for changing between routes. [Metro Station](/patterns/facilities/metro-station/) <IdPill id="FAC-MST-11" />, [Intercity Train Station](/patterns/facilities/intercity-train-station/) <IdPill id="FAC-ITS-12" />, [Intercity Bus Station](/patterns/facilities/intercity-bus-station/) <IdPill id="FAC-IBS-14" /> and [Ferry Terminal](/patterns/facilities/ferry-terminal/) <IdPill id="FAC-FTM-13" /> cover the station itself.

## Why this pattern exists

Once a stop grows past one platform and shelter, riders are changing between routes or between bus and train. That calls for clear signs, room to move and often toilets or food. Zuid-Holland, a Dutch province, calls a bus station with many transfers a small hub and a rail station with at least one other kind of transit a large one.<Citation index={1} />

## Key considerations

### Who is planned for first

The Commonway System ranks how people arrive:

1. Walking
2. Biking
3. Bus
4. Drop-off
5. Park and ride

Washington, DC's transit agency uses the same order.<Citation index={2} /> Access for disabled people is planned into every one of them.<Citation index={2} />

### The walk between bus and train

Keep it as short as possible. A target is 500 ft from the farthest bus bay to the station entrance, which is one agency's figure, from Washington, DC.<Citation index={2} /> The Commonway System's own advice: routes are direct, step-free and covered where possible, with few street crossings, and stops for the busiest routes and accessible drop-off sit closest to the entrance. An existing station that can't meet the target improves the route first.

### Layout

| Part | Dimension |
| --- | --- |
| Farthest bus bay to the station entrance | 500 ft<Citation index={2} /> |
| Sawtooth bus bay, 40 ft bus | 70 ft long with a 6 ft indent<Citation index={2} /> |
| Clear walkway along a row of 1 or 2 bays | 6 ft<Citation index={2} /> |
| Along 3 or 4 bays | 8 ft<Citation index={2} /> |
| Along 5 bays, or 6 | 10 ft, or 12 ft<Citation index={2} /> |

Sawtooth (angled-step) bays let buses pull in and out easily and take much less curb than a straight line of bays. The same agency bans bays that make a bus back out.<Citation index={2} />

### Comfort, safety and signs

- Shelter and seats at every waiting place (see [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" />). Toilets and food suit large hubs.<Citation index={1} />
- Drinking fountains are expected at hubs in hot climates (see [Drinking Fountain](/patterns/elements/drinking-fountain/) <IdPill id="ELM-DRF-33" />).
- Good sight lines and lighting, cameras and call points at major stops.<Citation index={3} />
- Label each bay, and make signs from different agencies read as one system.
- Bike parking close to the entrance (see [Secure Bike Parking](/patterns/facilities/secure-bike-parking-bike-station/) <IdPill id="FAC-SBP-10" />).

No before-and-after study of building a transit center, and no crash study of hubs, was found. National research guidance on getting to rail stations is in TCRP Report 153.<Citation index={4} />

## Related patterns

<div class="cw-links">

- [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" />
- [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" />
- [Park-and-Ride](/patterns/facilities/park-and-ride/) <IdPill id="FAC-PNR-06" /> (arrival by car, ranked last)
- [Bike-Share Station](/patterns/facilities/bike-share-station/) <IdPill id="FAC-BSS-09" />
- [Secure Bike Parking / Bike Station](/patterns/facilities/secure-bike-parking-bike-station/) <IdPill id="FAC-SBP-10" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Province of Zuid-Holland, *Haltevisie* (August 2022), pp. 5 and 10 to 11. In Dutch.](https://www.zuid-holland.nl/publish/library/55/haltevisie_zuid-holland_publicatie.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Washington Metropolitan Area Transit Authority, *Station Site and Access Planning Manual*, Chapters 1 and 2, copy hosted by BART.](https://analytics.bart.gov/sites/default/files/docs/WMATA%20Station%20Site%20and%20Access%20Planning%20Manual.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual*, Section 1730.04(2)(h), quoting AASHTO's 2014 guide to transit facilities. The AASHTO guide was not read.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1730.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [TCRP Report 153, "Guidelines for Providing Access to Public Transportation Stations," Transportation Research Board.](https://nap.nationalacademies.org/catalog/14614/guidelines-for-providing-access-to-public-transportation-stations) Listed for further reading; not read.
