---
title: "Park-and-Ride"
description: "A parking lot or garage where people leave a car and ride transit the rest of the way, placed near where trips start or at the end of a line."
patternId: FAC-PNR-06
status: situational
date: 2026-08-31
image: /patterns/fac-pnr-06-park-and-ride.png
llms: "A parking lot or garage where people leave a car and ride transit the rest of the way, placed near where trips start or at the end of a line. It does not belong in a station's walkable center, and towns should consider charging."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-pnr-06'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A parking lot or garage where people leave a car and ride transit the rest of the way, placed near where trips start or at the end of a line.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A park-and-ride serves one trip: a driver leaves a car all day and takes transit onward. It can take cars off busy roads, but it can also draw riders who used to walk, bike or take transit the whole way, and it uses land beside a station that could hold homes and shops.

## Key considerations

### Where it goes

- Near where trips start, or at the end of a line.
- Never in a station's walkable center. An existing lot there may stay until the land is ready for homes or shops.

A review of European studies found that lots near the destination catch more cars (about 47 per 100 spaces, against 21 near where trips start), but transit use falls a little and driving to reach them rises. Lots near where trips start slightly cut car travel and raise transit use.<Citation index={1} />

A survey of 738 users at nine rail park-and-rides around Rotterdam and The Hague found some had switched from transit or bikes. Remote lots did better than lots at the city edge, and the study suggested a parking fee would reduce these effects.<Citation index={2} /> Only the abstract was read.

In Charlotte, North Carolina, a study predicted that moderately dense housing in place of the lot would cut driving at four of seven light rail stations. At the suburban end of the line, no version with housing did.<Citation index={3} /> Only the abstract was read.

### Price

Towns consider charging for parking. No measured US result of charging at these lots was found.

### Access and layout

- Accessible parking spaces, drop-off, bus stops and bike parking stay close to the platform, everywhere. Federal accessibility rules require an accessible route from accessible parking, public sidewalks and transit stops to the entrance.<Citation index={4} />
- Other car spaces can be farther out. Washington, DC's transit agency ranks park and ride last among ways to arrive, with the farthest space no more than 1,500 ft from the station entrance.<Citation index={5} />
- Size the lot to realistic ridership. Too big invites driving and wastes land; too small turns riders away.
- Arrivals and departures bunch at the start and end of the workday, so plan entrances and drop-off for surges. TCRP reports cover station access and park-and-ride demand.<Citation index={6} /><Citation index={7} />

The Commonway System's position is that towns should not force developers to build parking. See [Surface Parking Lot](/patterns/facilities/surface-parking-lot/) <IdPill id="FAC-SPL-04" />.

## Related patterns

<div class="cw-links">

- [Surface Parking Lot](/patterns/facilities/surface-parking-lot/) <IdPill id="FAC-SPL-04" /> (layout, trees and parking rules)
- [Parking Garage / Structure](/patterns/facilities/parking-garage-structure/) <IdPill id="FAC-PGS-05" />
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" />
- [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Zijlstra, Vanoutrive and Verhetsel, "A meta-analysis of the effectiveness of park-and-ride facilities," *European Journal of Transport and Infrastructure Research* 15(4) (2015).](https://journals.open.tudelft.nl/ejtir/article/download/3099/3285)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Mingardo, "Transport and environmental effects of rail-based Park and Ride: Evidence from the Netherlands," *Journal of Transport Geography* 30 (2013).](https://repub.eur.nl/pub/39335)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Duncan, on replacing park-and-ride lots with transit-oriented development, *Transport Policy* 81 (2019).](https://econpapers.repec.org/RePEc:eee:trapol:v:81:y:2019:i:c:p:293-301)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Sections 206.2.1 and 208.3.1.](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Washington Metropolitan Area Transit Authority, *Station Site and Access Planning Manual*, Section 1.3 and Figure 2-2, copy hosted by BART.](https://analytics.bart.gov/sites/default/files/docs/WMATA%20Station%20Site%20and%20Access%20Planning%20Manual.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [TCRP Report 153, "Guidelines for Providing Access to Public Transportation Stations," Transportation Research Board.](https://nap.nationalacademies.org/catalog/14614/guidelines-for-providing-access-to-public-transportation-stations) Listed for further reading; not read.
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [TCRP Report 95, Chapter 3, "Park-and-Ride/Pool," Transportation Research Board.](https://www.nationalacademies.org/read/23432/chapter/2) Listed for further reading; not read.
