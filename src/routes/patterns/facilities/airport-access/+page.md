---
title: "Airport Access"
description: "The ways people get between an airport terminal and the places around it, with rail or bus at the door first and private cars last."
patternId: FAC-APA-21
status: recommended
date: 2027-01-01
image: /patterns/fac-apa-21-airport-access.png
llms: "The ways people get between an airport terminal and the places around it, with rail or bus at the door first and private cars last. A station in or beside the terminal, direct and frequent service at every shift time, and walking and biking routes to the door. Runways and airfields are not covered."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-apa-21'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The ways people get between an airport terminal and the places around it, with rail or bus at the door first and private cars last. Runways and airfields are not part of this pattern.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

An airport is a very large workplace as well as a place to catch a plane. Where the only practical way in is by car, roads fill, large areas go to parking, and people who don't drive are left out.

Nationally, only about 4% of US airport workers said they used transit to get to work.<Citation index={1} /> Zurich shows what is possible: in 2024, 58% of departing passengers and 51% of airport workers came by public transport, in a survey that left walking and biking out of the count.<Citation index={2} /> Zurich also has train, bus and light rail service that reaches across a whole country, which few airports have.

## Key considerations

### The station

- **In or beside the terminal,** reached on foot. Cleveland's airport rail station is inside its terminal.<Citation index={1} />
- **Where the line can't reach the terminal,** a frequent automated train (a "people mover") is the next best link. A bus from a far station adds a transfer, and transfers put people off.<Citation index={1} />
- **Direct and frequent,** to the city center and the places where riders and workers live. Long travel times and unreliable service push people back to cars.<Citation index={1} />
- **Step-free** from train or bus to check-in, with level boarding and room for suitcases. Federal accessibility standards require an accessible route from transit stops, loading zones, parking and public sidewalks to the entrance each one serves.<Citation index={3} />

Rail is not always the answer. It is costly, and where roads are clear and parking is cheap, fewer people will pay to use it.<Citation index={4} /> A direct bus in its own [lane](/patterns/elements/bus-lane/) can be built first.

### Fares and workers

The ordinary transit fare applies, with no airport surcharge. Where a surcharge already exists, airport workers are exempt. This is the Commonway System's own rule; no study of ridership before and after removing a surcharge is relied on here.

Flights leave early and land late, and shifts follow them. Transit that doesn't run when a shift starts or ends is no use to that worker.<Citation index={1} /> The Commonway System's standard is service at every shift time, including overnight. Boston's airport runs an overnight shuttle for workers whose shifts start outside transit hours.<Citation index={1} />

### Walking and biking

Many workers live close by. At London Luton, nearly half of staff live within 10 miles.<Citation index={5} />

- A continuous sidewalk and a [protected bike lane](/patterns/elements/protected-bike-lane-cycle-track/) from nearby neighborhoods and job sites to the terminal door.
- Lit routes that stay usable at night, with signals or grade separation at ramps and fast roads.
- [Secure bike parking](/patterns/facilities/secure-bike-parking-bike-station/) at the terminal and at workplaces, and bikes allowed on the connecting train or shuttle.

### The curb

The curb order is the Commonway System's own. It puts the vehicles carrying the most people closest to the door.

| Order from the terminal door | Who stops there |
| --- | --- |
| 1 | Public buses and trams |
| 2 | Shared vans and shuttles |
| 3 | Taxis and app rides |
| 4 | Private cars |

Accessible drop-off stays close to the door. Being dropped off by car is not a gain for the roads: at Zurich, 92% of people accompanying travelers came by car.<Citation index={2} /> See [Pick-Up and Drop-Off Zone](/patterns/facilities/pick-up-drop-off-zone/).

### Parking money

Parking is a large source of airport income, which can make an airport slow to help transit.<Citation index={1} /><Citation index={4} /> In a 2003 industry survey, it made up 17 to 29% of US airports' income from sources other than flying.<Citation index={4} />

The Commonway System's answer is to plan for the loss: set a public transit target, count passengers and workers separately, and put part of parking and drop-off charges toward transit. London Gatwick funds a sustainable transport fund from a levy on parking spaces and staff permits.<Citation index={6} /> A 2026 draft policy for an expanded Heathrow would require at least half of passengers to arrive by public transport once the airport can handle 116 million passengers a year.<Citation index={7} />

## Related patterns

<div class="cw-links">

- [Metro Station](/patterns/facilities/metro-station/) <IdPill id="FAC-MST-11" /> (the station at the terminal)
- [Intercity Train Station](/patterns/facilities/intercity-train-station/) <IdPill id="FAC-ITS-12" /> (trains to other cities)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (where buses and trains meet)
- [Pick-Up and Drop-Off Zone](/patterns/facilities/pick-up-drop-off-zone/) <IdPill id="FAC-PDZ-18" /> (the curb)
- [Parking Garage / Structure](/patterns/facilities/parking-garage-structure/) <IdPill id="FAC-PGS-05" /> (the income to plan around)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [U.S. Government Accountability Office, *Accessing Airports: Available Public Transit Options and Efforts to Promote Their Use*, GAO-26-107817 (2026).](https://files.gao.gov/reports/GAO-26-107817/index.html) The 4% is GAO's estimate from Census data.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Flughafen Zürich AG, "Modal split continues to develop positively," 2024 survey results.](https://newsroom.flughafen-zuerich.ch/en/modal-split-continues-to-develop-positively/)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Section 206.2.1, "Site Arrival Points."](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [U.S. Government Accountability Office, *Intermodal Transportation*, GAO-05-727 (2005).](https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-05-727/html/GAOREPORTS-GAO-05-727.htm)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [London Luton Airport, *Airport Surface Access Strategy 2024 to 2028*, "Active Travel."](https://eu-assets.contentstack.com/v3/assets/blt4d5e17844b60f82b/blt8d88d31a52a7fb88/6793c5981580511476103099/Surface-Access-Strategy-2024-2028.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Gatwick Airport, *Surface Access Commitments* (version 7, January 2025), Section 5.2.](https://nsip-documents.planninginspectorate.gov.uk/published-documents/TR020005-003892-5.3%20ES%20Appendix%205.4.1%20Surface%20Access%20Commitments%20-%20Version%207%20-%20Clean.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [UK Department for Transport, *A Strategic Vision for Transport to an Expanded Heathrow Airport* (June 2026), Section 2.](https://assets.publishing.service.gov.uk/media/6a3393630bea238415c9a1d7/a-strategic-vision-for-transport-to-an-expanded-heathrow-airport.pdf)
