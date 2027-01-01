---
title: "Shared Vehicle Parking"
description: "Marked places to leave shared cars, scooters and dockless bikes, so they are easy to find and never block the walking route."
patternId: FAC-SVP-19
status: recommended
date: 2027-01-01
image: /patterns/fac-svp-19-shared-vehicle-parking.png
llms: "Marked places to leave shared cars, scooters and dockless bikes, so they are easy to find and never block the walking route."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-svp-19'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Marked places to leave shared cars, scooters and dockless bikes, so they are easy to find and never block the walking route.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A shared car can let a household do without owning one. A shared scooter or bike can cover the trip to the bus. Left anywhere, the same vehicles become obstacles.

In a German survey of 276 blind and partly sighted people, half had tripped or fallen over a parked e-scooter. Badly parked scooters caused them far more trouble than moving ones.<Citation index={1} />

## Key considerations

### Car share

The effect on car ownership depends on the kind of service.

- **Cars returned to a fixed space:** across 35 large German cities, each shared car went with about nine fewer private cars.<Citation index={2} />
- **Cars left anywhere in a zone:** the same study found no clear effect.<Citation index={2} /> A survey of one company's users in 11 European cities found that each shared car went with about two to five private cars sold.<Citation index={3} /> Surveys rely on what members say about themselves.

The Commonway System's own position is to reserve on-street spaces for fixed-space car share near homes and transit, after bus stops, accessible spaces, drop-off and loading. Spaces on private lots work too. Reserved spaces are not added where a street has no parking.

### Scooters and dockless bikes

- They belong in marked parking areas, never in the walking space. This is the Commonway System's advice.
- Put the areas in the planting and furniture strip or in a former car space, near corners and stops, without covering ramps, crossings, bus boarding areas or accessible spaces.
- An edge a white cane can find separates them from the walking path. UK sight-loss advice asks for a curb at least 60 mm (2.4 in) high.<Citation index={4} />
- A corral in the street gets the same protection as a [bike parking corral](/patterns/facilities/bike-parking-corral/) <IdPill id="FAC-BPC-08" />.
- Parked scooters keep out of the [clear corners](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" />.

### Does marked parking work?

In Portland, parking followed the rules more often on blocks with marked scooter areas. Overall, 76% of scooters observed still broke at least one of the city's parking rules.<Citation index={5} /> Marked areas need to be close together, and operators need to move stray vehicles quickly.

For scale, a study of five US cities found that 0.8% of the scooters and bikes observed were improperly parked, against 24.7% of motor vehicles. One of the authors worked for a scooter company.<Citation index={6} /> A low rate can still leave a blind person with a fall.

## Related patterns

<div class="cw-links">

- [Bike-Share Station](/patterns/facilities/bike-share-station/) <IdPill id="FAC-BSS-09" /> (bikes with docks)
- [Bike Parking Corral](/patterns/facilities/bike-parking-corral/) <IdPill id="FAC-BPC-08" /> (parking in a former car space)
- [Electric Vehicle Charging](/patterns/facilities/electric-vehicle-charging/) <IdPill id="FAC-EVC-20" /> (charging shared cars)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (where shared trips connect)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Michael Hardinghaus and Rebekka Oostendorp, "Feelings of Insecurity, Obstacles and Conflicts: Issues Blind People Have with E-Scooters in Public Space and Potential Improvements" (2022).](https://elib.dlr.de/190717) Only the abstract was read.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Aaron Kolleck, "Does Car-Sharing Reduce Car Ownership? Empirical Evidence from Germany," *Sustainability* 13(13) (2021).](https://www.mdpi.com/2071-1050/13/13/7384)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Jochem and others, "Does free-floating carsharing reduce private vehicle ownership? The case of SHARE NOW in European cities," *Transportation Research Part A* 141 (2020).](https://pmc.ncbi.nlm.nih.gov/articles/PMC7544607)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [RNIB, *Advice for e-scooter operators participating in rental e-scooter trials.*](https://media.rnib.org.uk/documents/Sight_loss_sector_advice_for_e-scooter_rental_operators.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Hemphill and others, "Congested sidewalks: The effects of the built environment on e-scooter parking compliance," *Journal of Transport and Land Use* 15(1) (2022).](https://jtlu.org/index.php/jtlu/article/view/2110)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Cornell University, "Study explores micromobility, improper parking in 5 cities" (March 2020).](https://news.cornell.edu/node/317746) The study itself was not read.
