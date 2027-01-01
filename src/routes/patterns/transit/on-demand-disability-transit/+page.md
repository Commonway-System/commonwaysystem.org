---
title: "On-Demand and Disability Transit"
description: "Shared rides booked on request, from a door or a nearby pick-up point, for disabled people and for places too thin for a bus route."
patternId: TRN-ODT-07
ratings:
  - status: recommended
    where: for disabled riders and thinly settled places
  - status: situational
    where: in place of a bus route
date: 2027-01-01
image: /patterns/trn-odt-07-on-demand-disability-transit.png
llms: "Shared rides booked on request, for disabled people and for places too thin for a bus route. It never replaces a busy bus route, and it costs far more per trip than a bus."
---

<script>
  import viewerData from '$lib/data/street-configs/trn-odt-07'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'

  const columns = [
    { label: 'Commonway System', highlight: true },
    { label: 'Federal / State rules' },
    { label: 'US agency practice' },
    { label: 'Practice abroad' },
    { label: 'Dutch practice' },
  ]

  const guidanceRows = [
    {
      label: 'Who it is for',
      cells: [
        { summary: 'Disabled riders, then thin places.', content: ['Disabled people who cannot use the bus, and places too thinly settled for a useful route.'] },
        { summary: 'ADA: people who cannot use the fixed route.', content: ['Eligibility covers people whose disability keeps them from riding, boarding or reaching the fixed route.', { cite: 2 }] },
        { summary: 'King County: anyone in the zone.', content: ['King County Metro Flex serves anyone within its neighborhoods.', { cite: 7 }] },
        { summary: 'England: rural public services.', content: ['England funded 18 rural and suburban pilots open to the public.', { cite: 9 }] },
        { summary: 'Screened, for people who cannot travel alone.', content: ['Most target-group schemes screen riders, mainly by whether they can travel by themselves, for example by public transport.', { cite: 11 }] },
      ],
    },
    {
      label: 'Area and hours',
      cells: [
        { summary: 'At least the legal corridor, all the hours buses run.', content: ['Paratransit covers at least what the law requires and runs the same hours as the buses. Public on-demand zones stay small.'] },
        { summary: 'Three quarters of a mile each side of routes; same hours.', content: ['Corridors three quarters of a mile each side of every bus route, and a circle of that radius around rail stations. Same hours and days as the fixed route.', { cite: 3 }] },
        { summary: 'Defined neighborhoods.', content: ['Metro Flex operates inside named neighborhood zones.', { cite: 7 }] },
        { summary: 'Rural pilots: smaller zones got more riders per hour.', content: ['Across the English pilots, schemes with smaller areas generally carried more trips per vehicle hour.', { cite: 9 }] },
        { summary: 'Local rides up to 5 zones; Valys beyond.', content: ['Municipal rides for disabled people cover up to 5 zones. A national service, Valys, covers longer social trips.', { cite: 11 }] },
      ],
    },
    {
      label: 'Booking',
      cells: [
        { summary: 'Same day, by app and by phone.', content: ['Same-day booking wherever the service can, by app and by phone, in accessible formats.'] },
        { summary: 'Next day at minimum.', content: ['A trip requested one day must be scheduled the next. A pickup cannot be pushed more than an hour either side of the time wanted. Up to 14 days ahead is allowed.', { cite: 3 }] },
        { summary: 'App or phone, on demand.', content: ['Metro Flex rides are booked by app or by calling customer service.', { cite: 7 }] },
        { summary: 'App and phone; 11% by phone.', content: ['All the English pilots took app or phone bookings; 11% were by phone.', { cite: 9 }] },
        { summary: 'Not researched.', content: [{ note: 'No current national Dutch booking rule was read.' }] },
      ],
    },
    {
      label: 'Fare',
      cells: [
        { summary: 'The same as the bus.', content: ['The same fare as the bus, transfers included, with a way to pay without a smartphone or card.'] },
        { summary: 'No more than twice the full bus fare.', content: ['Paratransit fares cannot exceed twice the full fixed-route fare for a similar trip.', { cite: 3 }] },
        { summary: 'Bus fare; transit card, phone ticket or bank card.', content: ['Metro Flex charges a bus fare, paid with the regional transit card on board, a phone ticket, or a bank card through the app or by phone.', { cite: 7 }] },
        { summary: 'Fares varied widely.', content: ['Revenue per trip in the English pilots ran from £0.86 to £5.22.', { cite: 9 }] },
        { summary: 'Valys: 20 euro cents a km (2016).', content: ['Valys riders paid 20 euro cents a kilometer when the report was written.', { cite: 11 }] },
      ],
    },
    {
      label: 'Pick-up and vehicles',
      cells: [
        { summary: 'Door to door for those who need it; all vehicles accessible.', content: ['Door to door for riders who need it. Others walk a short way to a marked, lit, accessible pick-up point. Every vehicle is accessible.'] },
        { summary: 'Origin to destination for paratransit.', content: ['Paratransit is origin to destination, with feeder service to accessible buses allowed in some cases.', { cite: 5 }, ' A public demand service may buy inaccessible vehicles only if disabled riders get equal service.', { cite: 6 }] },
        { summary: 'Nearby pick-up point, or no walk.', content: ['Metro Flex names a pick-up point a short walk away, and assigns an accessible vehicle with no walk to riders who need one.', { cite: 7 }] },
        { summary: 'Virtual and real stops.', content: ['Some English pilots pick up at designated stops, real or virtual.', { cite: 9 }] },
        { summary: 'Reaching the stop is the hard part.', content: ['The walk between door and stop is a barrier for many riders. In some rural areas, lightly used lines have become demand services that can go door to door.', { cite: 11 }] },
      ],
    },
    {
      label: 'Cost',
      cells: [
        { summary: 'Budget for a high cost per trip.', content: ['Budget for a high subsidy per trip, and publish it.'] },
        { summary: 'US average, 2025: about 6 times a bus trip.', content: ['In 2025, operating cost averaged $52.33 a trip for demand response against $8.57 for buses, at 2 trips per vehicle hour against 23.', { cite: 8 }] },
        { summary: 'King County: about $87 a trip (2025).', content: ['King County Metro\'s demand response service, taxis included, cost about $87 a trip in 2025.', { cite: 8 }] },
        { summary: 'England: about 2 trips an hour.', content: ['The pilots averaged 2.1 trips per vehicle hour and drove 77 empty miles for every 100 with riders.', { cite: 9 }] },
        { summary: 'About 680 million euros a year.', content: ['The main target-group schemes carried at least 600 million passenger-kilometers for about 680 million euros net (2015).', { cite: 11 }] },
      ],
    },
    {
      label: 'Beside fixed routes',
      cells: [
        { summary: 'Never replaces a busy route.', content: ['Never replaces a busy fixed route. Accessible routes and stops come first.'] },
        { summary: 'Paratransit is required alongside routes.', content: ['Public agencies running fixed routes must run comparable paratransit.', { cite: 1 }, ' Commuter bus, commuter rail and intercity rail are exempt.', { cite: 1 }] },
        { summary: 'One county: more jobs, more cost.', content: ['A California model found microtransit beside fixed routes costs the agency more but greatly improves access to jobs.', { cite: 12 }] },
        { summary: 'Global record: many services fail.', content: ['A review of demand services worldwide found half lasting under seven years, and newer app-based ones failing fastest.', { cite: 10 }] },
        { summary: 'Some rural lines converted.', content: ['In some rural areas, lightly used bus lines have been changed into demand services.', { cite: 11 }] },
      ],
    },
  ]
</script>

Shared rides booked on request, from a door or a nearby pick-up point, for disabled people and for places too thin for a bus route.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="transit" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" />

Compact, Urban and Core places have it too, as door-to-door service for disabled riders beside the bus routes.

</div>

## Layered guidance across sources

The Commonway System column is the answer. The others show what it was built from. Demand response covers paratransit, dial-a-ride and app-booked "microtransit" alike.

<GuidanceTable rows={guidanceRows} columns={columns} caption="On-demand and disability transit by source: the Commonway System answer, federal rules, US agency practice, practice abroad and Dutch practice" />

## Design notes

### Two jobs, often mixed up

**Paratransit** is the door-to-door service that the Americans with Disabilities Act requires beside bus and rail routes. It is a civil right, not an extra. Riders apply; if an agency has not decided within 21 days of a complete application, the applicant is served unless and until it says no.<Citation index={4} /> No trip may be ranked by its purpose, and no waiting list or cap on trips is allowed.<Citation index={3} />

**Public on-demand service** (dial-a-ride, microtransit) is open to anyone in a zone. It is a choice, made where fixed routes would run nearly empty.

A third use is the last leg: a ride to a train or frequent bus from places those lines don't reach.

### Who gets left out

A service booked only by app leaves out people without a smartphone, a data plan or a bank card. In England's pilots, about one booking in nine came by phone,<Citation index={9} /> so a phone line is not a leftover to drop later. Booking staff, trip information and eligibility forms need to work for people who are blind, deaf or hard of hearing; federal rules already require paratransit eligibility material in accessible formats on request.<Citation index={4} />

### Pick-up points

A pick-up point is where a rider who can walk a little meets the vehicle, which saves the vehicle a detour. It needs a sidewalk to it, a curb ramp, light, a seat where people wait often, and a sign or marking that the driver and rider both recognize. Where any of these is missing and a rider cannot manage, the vehicle comes to the door.

### Fixed routes come first

An accessible bus with an accessible stop and a safe walk to it serves a disabled rider on their own schedule. So sidewalks, curb ramps and [stops](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" /> come before adding vehicles that must be booked. Paratransit remains for those who still cannot use them.

### What it does well

- Reaches disabled riders door to door, which no route can.
- Serves scattered homes where a bus would carry few people.
- Gives access to work and care. A California study of rural service that replaced a bus found taxi and car-based trips fell afterward, and judged the higher cost worth weighing against better access.<Citation index={13} />

### What it does badly

Every rider added takes more driving, so cost grows with use. A bus fills empty seats at almost no extra cost; a van cannot. National figures are above, and they mix paratransit and public services, which differ. A review of services worldwide found app-based ones cost more, with costs still rising, while specialist services for disabled people were relatively cheaper.<Citation index={10} /> Simple designs, such as a route that bends to pick people up, lasted longer than anywhere-to-anywhere ones.<Citation index={10} />

England's rural pilots show the other side: bus trips mostly grew faster in pilot areas than elsewhere, but local authorities accepted that the services would likely need ongoing subsidy, and the report warns it is likely to be large for each trip.<Citation index={9} />

### If a town offers it

These are the Commonway System's own rules, not a source's.

1. Never cut a busy fixed route to pay for it. Where a route already carries many riders, add buses instead.
2. Set a same-day goal, and publish waits and refused requests, so a service that quietly turns people away is seen.
3. Keep phone booking and cash or a no-smartphone option.
4. Set in advance the ridership at which a zone becomes a fixed route.
5. Review cost per trip each year.

Book into the same trip planner as the buses, and let one fare cover the whole journey.

## Related patterns

<div class="cw-links">

- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (where a ride meets a line)
- [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" /> (the accessible stop that comes first)
- [Local Transit](/patterns/local-streets/local-transit/) <IdPill id="LOC-LTR-10" /> (what a Local street looks like with a bus)
- [Intercity Bus Station](/patterns/facilities/intercity-bus-station/) <IdPill id="FAC-IBS-14" /> (reaching other towns)
- [Pick-Up and Drop-Off Zone](/patterns/facilities/pick-up-drop-off-zone/) <IdPill id="FAC-PDZ-18" /> (a place to wait at the curb)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [49 CFR § 37.121, comparable complementary paratransit.](https://www.law.cornell.edu/cfr/text/49/37.121)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [49 CFR § 37.123, ADA paratransit eligibility standards.](https://www.law.cornell.edu/cfr/text/49/37.123)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [49 CFR § 37.131, service criteria for complementary paratransit.](https://www.law.cornell.edu/cfr/text/49/37.131)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [49 CFR § 37.125, ADA paratransit eligibility process.](https://www.law.cornell.edu/cfr/text/49/37.125)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [49 CFR § 37.129, types of service.](https://www.law.cornell.edu/cfr/text/49/37.129)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [49 CFR § 37.77, vehicles for demand responsive systems for the general public.](https://www.law.cornell.edu/cfr/text/49/37.77)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [King County Metro, "Metro Flex."](https://kingcounty.gov/en/dept/metro/travel-options/metro-flex)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [Federal Transit Administration, National Transit Database, "2022 - 2025 NTD Annual Data - Metrics" (report year 2025, summed by mode).](https://data.transportation.gov/d/ekg5-frzt)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Chatterjee, K., Beyazit, E., and Shergold, I., *Rural Mobility Fund Phase 1 Evaluation* (UK Department for Transport, 2025).](https://assets.publishing.service.gov.uk/media/69383a8a5cc812f50aa41e71/rmf-phase1-evaluation.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Currie, G., and Fournier, N., "Why most DRT/Micro-Transits fail," *Research in Transportation Economics* 83 (2020).](https://www.worldtransitresearch.info/research/8124) Only the abstract was read.
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [Zijlstra, T., and Bakker, P., *Cijfers en prognoses voor het doelgroepenvervoer in Nederland* (KiM Netherlands Institute for Transport Policy Analysis, November 2016), in Dutch.](https://zoek.officielebekendmakingen.nl/blg-793891.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [UC Institute of Transportation Studies, "Integrating Microtransit Service with Traditional Fixed-Route Transit Costs More but Greatly Improves Access to Jobs" (policy brief, August 2024).](https://ucits.org/research_products/policy-brief-integrating-microtransit-service-with-traditional-fixed-route-transit-costs-more-but-greatly-improves-access-to-jobs/) Only the summary page was read.
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [Liu, M., Watkins, K., and Pike, S., "Rural Microtransit Service to Replace Fixed Route Service: A California Case Study," *Case Studies on Transport Policy* (2026).](https://itspubs.ucdavis.edu/publication_detail.php?id=4992) Only the abstract was read.
