---
title: "Pick-Up and Drop-Off Zone"
description: "A marked stretch of curb where people get in and out of cars, taxis and app rides, without stopping in a travel lane, bike lane or bus lane."
patternId: FAC-PDZ-18
status: recommended
date: 2027-01-01
image: /patterns/fac-pdz-18-pick-up-drop-off-zone.png
llms: "A marked stretch of curb where people get in and out of cars, taxis and app rides, without stopping in a travel lane, bike lane or bus lane. Includes an accessible space 8 by 20 ft with a 5 ft access aisle."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-pdz-18'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A marked stretch of curb where people get in and out of cars, taxis and app rides, without stopping in a travel lane, bike lane or bus lane.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Some people can only make a trip if a car reaches the door: many disabled and older people, someone coming home from a clinic, a parent with a sleeping child. Without a place to stop, drivers stop where they are.

The Commonway System puts drop-off ahead of general parking, along with bus stops, accessible spaces and loading.

## Key considerations

### Where it goes

Transit stations, schools, clinics, event venues and busy evening blocks. Use the side street where the main street has a bus lane or a busy bike route. Keep the zone out of the [clear corners](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" />, bus stops, bike lanes and bus lanes. At a [transit hub](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" />, accessible drop-off sits closest to the entrance.

### Accessible space

Where a street has a permanent passenger loading zone, PROWAG asks for at least one accessible one in every 100 ft of zone, or part of 100 ft.<Citation index={1} />

| Part | Dimension |
| --- | --- |
| Vehicle pull-up space | At least 8 ft wide and 20 ft long<Citation index={1} /> |
| Access aisle beside it | At least 5 ft wide, full length, level with the vehicle space, outside the travel lane<Citation index={1} /> |
| Sidewalk beside it | The middle half of the length kept free of objects<Citation index={1} /> |
| Connection | The aisle joins the accessible walking route, by a curb ramp or level transition where heights differ<Citation index={1} /> |

### Length

NACTO suggests 20 ft on the far side of an intersection, 40 ft on the near side and 60 ft in the middle of a block, plus 20 ft for each extra vehicle.<Citation index={2} /> Taxis can share the zone; where they wait, mark a separate taxi stand. A passenger zone is for stopping, not waiting, with a limit of a few minutes. Providence, Rhode Island, allows five in its commercial loading zones.<Citation index={3} />

### What a zone can and can't do

In Seattle's South Lake Union, more passenger zones, paired with an app setting that steered riders to them, cut stops in the travel lane from 20% to 14% of pick-ups and from 16% to 15% of drop-offs. Some drivers still stopped in the lane when zones were empty. Amazon was among the sponsors.<Citation index={4} />

### App rides, transit and traffic

A zone makes app rides tidier. It doesn't make them free of cost. In San Francisco, weekday delay rose 62% from 2010 to 2016; the modeled rise without app rides was 22%.<Citation index={5} />

On transit the studies disagree. One across US metro areas found Uber raised transit ridership about 5% after two years.<Citation index={6} /> A later working paper on the San Francisco Bay Area found app rides cut BART ridership by about 10% a year.<Citation index={7} /> A city should not plan app rides as a substitute for frequent transit.

### Schools

Give the car zone its own place, away from the school bus zone, so children don't walk between vehicles to reach it. Drivers who can't stop there can park legally nearby and walk the last stretch.<Citation index={8} /> Better still is fewer cars at the door: see [School Street](/patterns/local-streets/school-street/) <IdPill id="LOC-SCH-11" />.

## Related patterns

<div class="cw-links">

- [Loading Zone](/patterns/facilities/loading-zone/) <IdPill id="FAC-LDZ-16" /> (the same idea for goods)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (drop-off by the entrance)
- [School Street](/patterns/local-streets/school-street/) <IdPill id="LOC-SCH-11" /> (closing the street at arrival)
- [Park-and-Ride](/patterns/facilities/park-and-ride/) <IdPill id="FAC-PNR-06" /> (drop-off near the platform)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R212 and R311, "Passenger Loading Zones."](https://www.access-board.gov/prowag/complete.html)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Curbside Activity."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/curbside-activity/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Providence, *Commercial Loading Zones: Process and Standard* (April 2022).](https://www.providenceri.gov/commercial-loading-zones-process-and-standard_april2022/)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Goodchild, MacKenzie, Ranjbari and others, *Curb Allocation Change Project: Final Report* (University of Washington, June 2019).](https://www.urbanfreightlab.com/wp-content/uploads/2023/04/Curb-Allocation-Change-Project-UWUrbanFreightLab.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Erhardt and others, "Do transportation network companies decrease or increase congestion?" *Science Advances* 5 (2019).](https://pmc.ncbi.nlm.nih.gov/articles/PMC6506243/)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Hall, Palsson and Price, "Is Uber a substitute or complement for public transit?" (working paper, July 2017).](https://www.economics.utoronto.ca/public/workingPapers/tecipa-585.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Grant and Sturgeon, "Does Uber reduce public transit ridership? Evidence and impacts in the San Francisco Bay Area" (working paper, September 2024).](https://conference.nber.org/conf_papers/f211154/f211154.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Feet First, *Improve Your School Arrival and Departure Procedures*, a toolkit published by the Seattle Department of Transportation.](https://www.seattle.gov/Documents/Departments/SDOT/SRTS/ImproveYourSchoolArrivalandDepartureProcedures.pdf)
