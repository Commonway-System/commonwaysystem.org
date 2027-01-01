---
title: Ferry Route
description: A scheduled boat service that carries people, and sometimes cars or rail cars, across water where there is no bridge or tunnel.
patternId: TRN-FER-04
ratings:
  - status: recommended
    where: for walking and biking ferries
  - status: situational
    where: for car ferries
date: 2027-01-01
image: /patterns/trn-fer-04-ferry-route.png
llms: A scheduled boat service that carries people, and sometimes cars or rail cars, across water where there is no bridge or tunnel. Walking and biking ferries are recommended; car ferries depend on the place. People walking and biking board first.
---

<script>
  import viewerData from '$lib/data/street-configs/trn-fer-04'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'

  const columns = [{ label: 'Commonway System', highlight: true }, { label: 'Federal / State rules' }, { label: 'US agency practice' }, { label: 'Practice abroad' }, { label: 'Dutch practice' }]
  const guidanceRows = [
    {
      label: 'Who gets on first',
      cells: [
        { summary: 'People walking and biking board and leave first.', content: ['People walking, people with disabilities and people biking board and leave first, apart from cars. This order is the Commonway System\'s own.'] },
        { summary: 'No boarding order found.', content: ['No federal boarding order was found. Federal rules for passenger vessels cover disability access and service.', { cite: 17 }] },
        { summary: 'Washington: bikes get priority loading.', content: ['Washington State Ferries holds motorcycles and bikes at the dock end so they load and unload before cars.', { cite: 7 }] },
        { summary: 'Not researched.', content: ['Not researched.'] },
        { summary: 'Amsterdam: no cars on the city ferries.', content: ['The Amsterdam ferries across the IJ carry people walking, people biking, mopeds and small cars adapted for disabled people.', { cite: 6 }] },
      ],
    },
    {
      label: 'Cars waiting',
      cells: [
        { summary: 'Off town streets.', content: ['Car ferry lines wait in a holding area or remote lot, not on town streets or across driveways and bike lanes.'] },
        { summary: 'No federal rule found.', content: ['No federal rule was found.'] },
        { summary: 'Washington: room for one and a half boatloads.', content: ['Washington State Ferries plans holding room for one and a half boatloads in each direction, and uses shoulder lanes, remote lots or reservations for the overflow.', { cite: 7 }] },
        { summary: 'Scotland: weighs fixed links where deck space runs short.', content: ['Transport Scotland says bridges, causeways and tunnels can improve reliability, capacity and travel time, and recommends studying them on routes including one short of car deck space.', { cite: 3 }] },
        { summary: 'Amsterdam: cars only on the canal ferries.', content: ['Cars and trucks use the ferries on the North Sea Canal, not the ones across the IJ.', { cite: 6 }] },
      ],
    },
    {
      label: 'Fares',
      cells: [
        { summary: 'Part of the transit fare.', content: ['One fare system with buses and trains, with free transfers. This is the Commonway System\'s own position.'] },
        { summary: 'No federal rule found.', content: ['No federal rule was found.'] },
        { summary: 'New York: 4.50 dollars a ride.', content: ['NYC Ferry charged 4.50 dollars for a single ride from September 2024, or 2.90 dollars a ride in a ten-ride pack.', { cite: 9 }] },
        { summary: 'Not researched.', content: ['Not researched.'] },
        { summary: 'Amsterdam: free for walkers and riders.', content: ['The ferries across the IJ are free for people walking, biking and riding mopeds.', { cite: 4 }] },
      ],
    },
    {
      label: 'Disability access to the boat',
      cells: [
        { summary: 'Step-free, 1:12 or gentler where it can be.', content: ['A step-free route onto the boat, with walkways held to 1:12 or gentler through the tide range wherever space allows.'] },
        { summary: 'New terminals: covered. Boats: no final standard.', content: ['New terminals must be accessible, with an accessible route to the boarding ramp. The part of the federal rule for the boats themselves is still empty.', { cite: 17 }] },
        { summary: 'Washington: follows the proposed vessel guidelines.', content: ['Washington State Ferries applies the proposed gangway rules, with exceptions where walkers can only board over the car ramp.', { cite: 18 }] },
        { summary: 'Not researched.', content: ['Not researched.'] },
        { summary: 'Not researched.', content: ['Not researched.'] },
      ],
    },
    {
      label: 'Reliability',
      cells: [
        { summary: 'Publish it, and plan for the days the boat cannot sail.', content: ['Publish on-time and canceled sailings, and have a stated backup for storms and breakdowns. This is the Commonway System\'s own advice.'] },
        { summary: 'No federal rule found.', content: ['No federal rule was found.'] },
        { summary: 'Washington: 84.5% on time against a 95% goal.', content: ['Washington State Ferries was on time 84.5% of the time in the year to June 2025, against a goal of 95%. Lack of crew was the largest cause of canceled trips.', { cite: 10 }] },
        { summary: 'Not researched.', content: ['Not researched.'] },
        { summary: 'Amsterdam: 0.45% canceled in 2025.', content: ['The city ferry company canceled 0.45% of service in 2025.', { cite: 5 }] },
      ],
    },
    {
      label: 'Power',
      cells: [
        { summary: 'Battery electric where charging allows.', content: ['Battery or hybrid boats where the crossing is short enough and power can reach the dock.'] },
        { summary: 'Not researched.', content: ['Not researched.'] },
        { summary: 'Washington: moving to hybrid-electric.', content: ['Washington State Ferries plans to move its fleet to hybrid-electric power, with charging at up to 16 terminals.', { cite: 15 }] },
        { summary: 'Norway: nearly 90 electric ferries.', content: ['Norway\'s road administration counted nearly 90 electric ferries in early 2025.', { cite: 14 }] },
        { summary: 'Amsterdam: hybrid and electric boats.', content: ['The city ferry company reported seven hybrid and five fully electric boats in its 2025 report.', { cite: 5 }] },
      ],
    },
  ]
</script>

A scheduled boat service that carries people, and sometimes cars or rail cars, across water where there is no bridge or tunnel.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="transit" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case. The water decides more than the density does.

</div>

## Layered guidance across sources

Few national rules cover ferries, so much of this table is practice by one operator or one country.

<GuidanceTable columns={columns} rows={guidanceRows} caption="Ferry route guidance by source: the Commonway System answer, federal and state rules, US agency practice, practice abroad and Dutch practice" />

## Design notes

### When a boat beats a bridge

A ferry is worth choosing where a bridge or tunnel would cost far more than the trips justify, where the water is wide or deep, where tall ships must pass, or where the link is needed soon. A ferry also works as a stand-in while a bridge is closed: Dutch provinces add walking and biking ferries during road works.<Citation index={1} />

A bridge or tunnel wins where many people cross all day. It never makes anyone wait for a sailing. But a road link for cars brings more driving. A study of Norway's fixed links (bridges and tunnels across water) found that in the long run real traffic might reach twice the forecast.<Citation index={2} /> The Commonway System's own advice is to test a walking, biking and transit bridge first where that is what people need.

### Walking and biking ferries

These are the best kind, and the Commonway System recommends them. The boat is a short moving link in a walking and biking route. Amsterdam's ferries across the IJ are free and run from behind Central Station.<Citation index={4} /> The city company made about 29 million passenger trips over the IJ in 2025, an estimate because its counters failed at times.<Citation index={5} /> The Netherlands calls a boat like this a walking and biking ferry (*fiets- en voetgangerspont*).<Citation index={1} />

To work well:

- **Run often.** About every 15 minutes or better in the day, so nobody needs a timetable. This is the Commonway System's own judgment.
- **Land near transit.** Dutch advice is to put landings no more than a few minutes' walk from bus and rail stops, or to send a bus to meet the boat.<Citation index={1} />
- **Keep the fare in the transit system,** with free transfers.

### Car ferries

Car ferries range from large ships, like Washington State Ferries and the Alaska Marine Highway, to small river boats and cable ferries, which are pulled across along a cable. British Columbia has looked at cable ferries as a way to cut costs.<Citation index={22} />

A car ferry works like a road with a hard limit: each sailing holds only so many vehicles. Lines form at busy times, so the terminal needs room to hold them off town streets.<Citation index={23} /> Adding boats raises that limit, and the Commonway System expects it to draw more driving, as [added road space does](/guide/induced-demand/). Priority for transit, walking and biking moves more people without more car space.

Big systems are costly to run. Washington's fares covered 49.8% of operating cost in the year to June 2024.<Citation index={11} /> A 2020 state work group found Alaska's fares covered about a third, with no route making money.<Citation index={12} /> Where no road exists, the boat is the only link, so cost alone does not decide it.

### Rail cars on boats

These carry **freight cars**, not passengers. In New York Harbor, the Port Authority's railroad floats rail cars about 4 miles (6 km) between Jersey City and Brooklyn. In 2017 it reported 14 cars on a barge, the load of 56 trucks, and a 40-minute trip.<Citation index={19} /> In Alaska, barges leave Seattle weekly for Whittier.<Citation index={20} /> A 2025 railroad study describes a barge that holds 48 rail cars, nearly a week each way, with storms often causing delays.<Citation index={21} /> [Freight Railroad](/patterns/transit/freight-railroad/) <IdPill id="TRN-FRR-03" /> covers the tracks at each end.

### Cost and evidence against

Ferries can cost a lot for each rider. New York City's Comptroller found that the city paid 12.88 dollars a ride in the year to June 2021, a pandemic year, against 8.59 dollars reported by the agency running the program.<Citation index={8} /> By the year to June 2025 that agency reported 8.33 dollars a ride, with fares covering 28.7% of operating cost.<Citation index={9} /> Neither counts the full cost of the docks and boats. The auditor counted only depreciation (their yearly wear), and in 2022 the agency left even that out.<Citation index={8} /> Before starting a route, compare its cost per rider with a bus or a bridge serving the same people.

### Emissions, electric boats and wake

Boats are not clean by default. A study of San Francisco Bay boats found that a ferry commute put out about as much climate pollution per passenger mile as driving, and could put out several to more than ten times the soot and nitrogen oxides.<Citation index={13} />

Battery boats change that. Norway put a battery car ferry, the Ampere, into service in 2015. The road administration says it saves nearly 1 million liters (260,000 gallons) of fuel a year.<Citation index={14} />

Fast boats also throw a wake that can wear away nearby beaches in narrow water.<Citation index={16} /> Waterfront owners on a narrow Washington passage won a court order in 2003 to slow the state's fast passenger boats. Study the shore before choosing a fast boat.<Citation index={16} />

### Weather and accessibility

Fog, wind, ice, high water and crew shortages can all stop a boat. Say what happens then: a bus over the nearest bridge, a second boat, or a posted alert.

Federal disability rules for passenger boats cover service and the shore facilities, but the section for the boats themselves is still empty.<Citation index={17} /> The U.S. Access Board proposed guidelines for large passenger vessels in 2013 and had not finished them when this page was written.<Citation index={18} /> [Ferry Terminal](/patterns/facilities/ferry-terminal/) <IdPill id="FAC-FTM-13" /> covers the route onto the boat.

## Related patterns

<div class="cw-links">

- [Ferry Terminal](/patterns/facilities/ferry-terminal/) <IdPill id="FAC-FTM-13" /> (where people board)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (where the boat meets buses and trains)
- [Freight Railroad](/patterns/transit/freight-railroad/) <IdPill id="TRN-FRR-03" /> (the tracks a rail barge serves)
- [Secure Bike Parking / Bike Station](/patterns/facilities/secure-bike-parking-bike-station/) <IdPill id="FAC-SBP-10" /> (leaving a bike at the dock)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Rijkswaterstaat, *Factsheet: Fiets- en voetgangerspont* (in Dutch).](https://www.rijkswaterstaat.nl/zakelijk/zakendoen-met-rijkswaterstaat/werkwijzen/werkwijze-in-gww/nederland-bereikbaar-hinderaanpak/toolbox/factsheet-fiets-en-voetgangerspont)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Welde, M., Tveter, E., and Odeck, J., "The traffic effects of fixed links: short and long-run forecast accuracy," *Transportation Research Procedia* (2019).](https://doi.org/10.1016/j.trpro.2019.12.007) Only the abstract was read.
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Transport Scotland, second Strategic Transport Projects Review, appraisal summary for recommendation 41 (December 2022).](https://www.transport.gov.scot/media/52545/recommendation-41-potential-sound-of-harris-sound-of-barra-fixed-link-and-fixed-link-between-mull-and-scottish-mainland.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [I amsterdam, "Amsterdam by ferry."](https://www.iamsterdam.com/en/travel-stay/getting-around/public-transport/ferry)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [GVB Veren, *Jaarverslag 2025* (annual report, in Dutch).](https://over.gvb.nl/content/uploads/2026/05/Jaarverslag-2025-8.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [GVB Veren, *Jaarverslag 2024* (annual report, in Dutch), ferry connections.](https://over.gvb.nl/content/uploads/2025/05/Jaarverslag-Veren-2024.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Washington State Ferries, *Terminal Design Manual* M 3082.06 (December 2025), Chapter 520, vehicle, motorcycle and bicycle holding.](https://wsdot.wa.gov/publications/manuals/fulltext/M3082/520.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [New York City Comptroller, news release on the audit of NYC Ferry costs (July 2022).](https://comptroller.nyc.gov/newsroom/comptroller-audit-finds-edc-underreported-the-costs-of-nyc-ferry-system-by-224-million-from-2015-to-2021) The note on capital costs is from the [audit report](https://comptroller.nyc.gov/reports/audit-report-on-the-new-york-city-economic-development-corporations-administration-of-the-nyc-ferry-operation/).
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NYC Ferry, *FY 2025 Report*.](https://images.ferry.nyc/wp-content/uploads/2026/03/30122917/FY-2025-Report.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [Washington State Department of Transportation, *FY 2025 Ferries Performance* (December 2025).](https://wsdot.wa.gov/sites/default/files/2026-01/Ferries-Report-FY2025PerformanceMeasures.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [Washington State Ferries, *Route Statements, FY 2024*.](https://wsdot.wa.gov/sites/default/files/2026-04/WSF-RouteStatements-FY2024.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [Alaska Marine Highway Reshaping Work Group, *Report to the Governor* (October 2020).](https://www.akleg.gov/basis/get_documents.asp?session=32&docid=13341)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [Sugrue, R., et al., "In-Use Passenger Vessel Emission Rates of Black Carbon and Nitrogen Oxides," *Environmental Science and Technology* 56 (2022).](https://doi.org/10.1021/acs.est.2c00435) Only the abstract was read.
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [Statens vegvesen, "Ampere 10 år" (February 2025, in Norwegian).](https://www.vegvesen.no/om-oss/presse/aktuelt/2025/02/ampere-10-ar/)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [Washington State Department of Transportation, ferry system electrification.](https://wsdot.wa.gov/construction-planning/major-projects/ferry-system-electrification)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [Blue Coast Engineering, confined waterways screening memo for the Puget Sound Regional Council passenger ferry study (March 2020).](https://psrc.org/media/2416)
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [49 CFR Part 39, transportation for individuals with disabilities: passenger vessels, Subparts D and E.](https://www.law.cornell.edu/cfr/text/49/part-39)
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> [U.S. Access Board, Passenger Vessels Accessibility Guidelines (proposed, not final).](https://www.access-board.gov/pvag/) Washington's use of the gangway rules is in [Chapter 300 of its Terminal Design Manual](https://wsdot.wa.gov/publications/manuals/fulltext/M3082/300.pdf).
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [Port Authority of New York and New Jersey, "Carfloats on New York Harbor: What Goes Around Comes Around" (February 2017).](https://portfolio.panynj.gov/2017/02/14/carfloats-on-new-york-harbor-what-goes-around-comes-around/)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [Alaska Railroad, freight routes.](https://www.alaskarailroad.com/freight/routes-map)
21. <span id="ref-21"></span><EvidenceChip tier="precedent" /> [Alaska Railroad, Whittier Terminal Master Plan, transportation study (August 2025).](https://www.alaskarailroad.com/sites/default/files/Communications/2025.08.29_Appendix_C_WTMP_Transportation_Study.pdf)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [Government of British Columbia, coastal ferry service release (2014).](https://news.gov.bc.ca/releases/2014TRAN0018-000294)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [Washington State Ferries, *Terminal Design Manual*, Chapter 340, roadway design and channelization.](https://wsdot.wa.gov/publications/manuals/fulltext/M3082/340.pdf)
