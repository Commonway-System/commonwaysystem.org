---
title: "Ferry Terminal"
description: "The place where people get on and off a ferry: a dock, a step-free walkway that follows the water level, somewhere to wait, and links to streets and transit."
patternId: FAC-FTM-13
status: recommended
date: 2027-01-01
image: /patterns/fac-ftm-13-ferry-terminal.png
llms: "The place where people get on and off a ferry: a dock, a step-free walkway that follows the water level, somewhere to wait, and links to streets and transit. People walking and biking get their own route and board first, and car lines wait off town streets."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-ftm-13'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The place where people get on and off a ferry: a dock, a step-free walkway that follows the water level, somewhere to wait, and links to streets and transit.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A boat rises and falls with tides and rivers, and people still have to walk onto it. At a car ferry, they also share the dock with lines of vehicles. A good terminal gives everyone a short, level-feeling, safe way aboard.

## Key considerations

### Getting down to the water

A floating dock rises and falls with the water. A hinged walkway, called a gangway, joins it to land, and it gets steeper as the water drops.<Citation index={1} /> Large terminals use a movable walkway that is raised and lowered to meet the boat.<Citation index={2} />

The proposed federal guideline for large passenger boats asks for a gangway slope of 1:12 or gentler, about 1 ft of drop in 12 ft. It lifts that limit for gangways on a pier at least 120 ft long in total, and where walkers can only board over the car ramp.<Citation index={3} /> It is not yet final. The Commonway System asks designers to hold 1:12 through as much of the tide range as space allows, not to stop at the exception. That is its own position.

New terminals must be accessible, with an accessible route from the waiting area to the boarding ramp.<Citation index={4} />

| Part | Washington State Ferries figure |
| --- | --- |
| Clear width of the movable walkway | 12 ft at least<Citation index={2} /> |
| Length | 120 ft at least<Citation index={2} /> |
| Clear height | 8.5 ft at least<Citation index={2} /> |
| Bike lane through a new terminal's car holding area | 5 ft at least<Citation index={5} /> |

These are one agency's figures for a large system. A small river landing can be much simpler, but still needs a step-free way down.

### Separate people from cars

- **Own route.** People walking get a walkway away from car lanes, on a bridge over them where needed.<Citation index={6} />
- **Order.** People walking, people with disabilities and people biking board and leave first. Washington loads bikes and motorcycles ahead of cars.<Citation index={5} /> Putting walkers and riders first is the Commonway System's own rule.
- **Bikes.** Give bikes a marked lane to the boat and a waiting space near the front, under cover where there is a roof nearby.<Citation index={5} />

### Waiting and connecting

- A covered, sheltered place to wait, with seats and toilets where many wait. Shade and wind protection matter on the water.
- Clear signs and live departure times.
- A bus stop within a few minutes' walk, as Dutch advice asks,<Citation index={7} /> with buses timed to the boat. As at a [Transit Hub](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" />, aim for no more than about 500 ft (a Washington, DC transit agency's figure) from the farthest bus bay to the boarding area. Washington also asks for priority bus access and covered bus waiting.<Citation index={6} />
- [Secure bike parking](/patterns/facilities/secure-bike-parking-bike-station/) <IdPill id="FAC-SBP-10" /> for people who leave a bike on shore.
- Put the terminal where people can walk to it. Long-stay car parking belongs away from a walkable center, as at [Park-and-Ride](/patterns/facilities/park-and-ride/) <IdPill id="FAC-PNR-06" />. Accessible spaces and drop-off stay close.

### Keep the car line off town streets

Washington plans a holding area for one and a half boatloads of vehicles in each direction. Even that does not stop backups when more arrive, so some terminals use shoulder lanes, remote lots or reservations.<Citation index={5} /> The Commonway System's own rule: the line never blocks a crosswalk, bike lane, bus stop or driveway, and never fills a main street. Emergency vehicles keep a clear way in.<Citation index={6} />

### Floods and rising water

Design the dock, walkways and buildings to keep working after a 100-year flood, with sea level rise added to the water level. Washington does this, and starts from the local flood maps.<Citation index={8} />

## Related patterns

<div class="cw-links">

- [Ferry Route](/patterns/transit/ferry-route/) <IdPill id="TRN-FER-04" /> (the service the terminal serves)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (transfers to buses and trains)
- [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" /> (waiting at the bus stop)
- [Secure Bike Parking / Bike Station](/patterns/facilities/secure-bike-parking-bike-station/) <IdPill id="FAC-SBP-10" /> (bikes left at the dock)
- [Park-and-Ride](/patterns/facilities/park-and-ride/) <IdPill id="FAC-PNR-06" /> (car parking kept away from the center)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [U.S. Access Board, ADA guide, Chapter 10, boating facilities (gangways and floating docks; ferry docks are outside its scope).](https://www.access-board.gov/ada/guides/chapter-10-boating-facilities/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Washington State Ferries, *Terminal Design Manual* M 3082.06 (December 2025), Chapter 620, passenger overhead loading.](https://wsdot.wa.gov/publications/manuals/fulltext/M3082/620.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [U.S. Access Board, proposed Passenger Vessels Accessibility Guidelines, Section V410, gangways (not final).](https://www.access-board.gov/pvag/ch-v4/)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [49 CFR § 39.61, terminals and other landside facilities.](https://www.law.cornell.edu/cfr/text/49/39.61)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Washington State Ferries, *Terminal Design Manual*, Chapter 520, vehicle holding and support areas.](https://wsdot.wa.gov/publications/manuals/fulltext/M3082/520.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Washington State Ferries, *Terminal Design Manual*, Chapter 550, site circulation.](https://wsdot.wa.gov/publications/manuals/fulltext/M3082/550.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Rijkswaterstaat, *Factsheet: Fiets- en voetgangerspont* (in Dutch).](https://www.rijkswaterstaat.nl/zakelijk/zakendoen-met-rijkswaterstaat/werkwijzen/werkwijze-in-gww/nederland-bereikbaar-hinderaanpak/toolbox/factsheet-fiets-en-voetgangerspont)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Washington State Ferries, *Terminal Design Manual*, Chapter 330, marine design (flood loading and sea level rise).](https://wsdot.wa.gov/publications/manuals/fulltext/M3082/330.pdf)
