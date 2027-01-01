---
title: "Neighborhood Delivery Hub"
description: "A small depot near homes and shops where parcels move from trucks to cargo bikes or handcarts, often with parcel lockers people can walk to."
patternId: FAC-NDH-17
status: situational
date: 2027-01-01
image: /patterns/fac-ndh-17-neighborhood-delivery-hub.png
llms: "A small depot near homes and shops where parcels move from trucks to cargo bikes or handcarts, often with parcel lockers. A Seattle pilot cut delivery truck miles and emissions per parcel, but delivered fewer parcels per hour."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-ndh-17'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A small depot near homes and shops where parcels move from trucks to cargo bikes or handcarts, often with parcel lockers people can walk to. It is also called a microhub.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

The last stretch of a delivery puts large vehicles on small streets, stopping again and again. A hub lets one truck drop a load nearby, and smaller vehicles finish the job.

A Seattle pilot tested one hub with one electric cargo bike. Per parcel, the bike traveled 50% fewer miles than trucks on similar routes, and tailpipe carbon dioxide fell 30%. The bike made 8 deliveries an hour against 19 for a truck on a similar route.<Citation index={1} /> The pilot was short and small, its rider was new to the work, and the bike mostly used sidewalks, which slowed it.

The evidence is thin, so this pattern is Situational.

## Key considerations

### What it suits

- Small parcels that don't spoil and aren't urgent, on routes with many stops close together. Large or heavy goods don't fit a cargo bike, and perishable or time-critical goods suffer from the extra handling.<Citation index={2} />
- Cargo bikes ride in bike lanes or the roadway, not on the sidewalk.
- Parking for each cargo bike is about 3 by 10 ft.<Citation index={3} />

### Size and location

Hubs vary widely. New York planned curbside versions about four car parking spaces long. A study for Washington, DC, found that a full hub needs 10,000 to 12,500 square feet. It also reports that companies answering New York's request for ideas preferred private, secure, indoor sites.<Citation index={2} />

The Commonway System's order of choice is indoor or off-street space first, such as part of a garage or an empty storefront, and a curb bay only after that. It never takes walking space or a bike lane. The Washington study puts hubs within half a mile of a main road or truck route, so supply trucks don't cross residential streets.<Citation index={2} />

### Who runs it

A hub can serve one company or many. A shared hub, run by a neutral operator, could cut the number of trips further, but companies asked by New York did not want to share space.<Citation index={2} /> The Commonway System's own position: where a city gives public curb or land, the hub should be open to more than one carrier, or the space should be offered on equal terms and for a limited time.

### Parcel lockers

Lockers save repeat visits to a door, but only if people don't drive to them. A study modeling New York deliveries with German emission factors found that lockers cut carbon dioxide only if fewer than about one customer in five drove to collect. For some other pollutants they did better even with more drivers.<Citation index={4} /> Put lockers where people already walk, outside the clear walking path.

### Start with a trial

Many earlier urban consolidation centers, larger relatives of these hubs, struggled to pay their way once public money was reduced or ended.<Citation index={5} /> A city should agree in advance what it will measure (truck miles, parcels per hour, complaints and cost), how long the trial runs, and what happens to the space if it stops.

## Related patterns

<div class="cw-links">

- [Loading Zone](/patterns/facilities/loading-zone/) <IdPill id="FAC-LDZ-16" /> (where the supply truck stops)
- [Protected Bike Lane](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> (the cargo bike's route)
- [Bike Parking Corral](/patterns/facilities/bike-parking-corral/) <IdPill id="FAC-BPC-08" /> (parking on the curb)
- [Parking Garage / Structure](/patterns/facilities/parking-garage-structure/) <IdPill id="FAC-PGS-05" /> (possible indoor space)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Urban Freight Lab, University of Washington, *The Seattle Neighborhood Delivery Hub Pilot Project: An Evaluation of the Operational Impacts.*](https://urbanfreightlab.com/wp-content/uploads/2023/04/UFL-Sea-Neighborhood-Delivery-Hub-Final-Report.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Nelson\Nygaard for the Metropolitan Washington Council of Governments and District DOT, *Delivery Microhub Feasibility Study.*](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/MWCOG%20Delivery%20Microhub%20Study%20Final%20Report.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Bike and Scooter Parking."](https://nacto.org/publication/urban-bikeway-design-guide/maintenance-and-operations/bike-and-scooter-parking/)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Schnieder, Hinde and West, "Sensitivity Analysis of Emission Models of Parcel Lockers vs. Home Delivery Based on HBEFA," *International Journal of Environmental Research and Public Health* (2021).](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8296152/)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> ["Defining Urban Freight Microhubs: A Case Study Analysis," *Sustainability* 14(1) (2022), reviewing earlier studies.](https://www.mdpi.com/2071-1050/14/1/532)
