---
title: How Freight Moves
description: How ports, rail yards, truck routes, warehouses and doorstep deliveries connect, and how a town can keep goods moving without putting its people at risk.
date: 2027-01-01
llms: Explains how freight moves from ports and rail yards through truck routes and warehouses to shops and doorsteps, why it matters to a town (truck crashes, warehouse air pollution, deliveries, rail crossings), what helps (cabs with direct vision, side guards, planned truck routes, quiet off-hour delivery, distance between warehouses and homes), and what the Commonway System does about it, with links to the Industrial Collector, Freight Railroad, Railroad Grade Crossing, Ferry Route, Loading Zone and Neighborhood Delivery Hub patterns.
---

<script>
  import { Citation, Diagram, EvidenceChip, RelatedMedia } from '$lib/theme/components'
  import SceneChoices from '$lib/theme/components/diagrams/SceneChoices.svelte'
  import * as diagrams from '$lib/data/guide-diagrams/freight-network'
</script>

_How goods reach a town, and what they pass on the way_

<SceneChoices data={diagrams.opening} />

From 2017 to 2019, an average of 71 people a year walking, cycling or riding a motorcycle in London were killed or seriously injured in collisions with heavy trucks. In 2024 the number was 35.<Citation index={1} />

In between, London did something unusual. It rated trucks on how much a driver can see straight out of the cab, and required heavy trucks to have better vision, or added safety equipment, to enter the city.<Citation index={1} /> Transport for London credits the rule. The figures are a before-and-after comparison, so they can't rule out other causes, but they point at something simple: how freight moves is a design choice.

## The chain

Most goods make several trips. A container may arrive at a port, ride a train to a rail yard, go by truck to a warehouse, and leave in a smaller truck or van for a shop or a front door. The last step is called the last mile, whatever its real length.

<Diagram data={diagrams.chain} />

Trucks do most of the carrying. In the United States, roughly 65 percent of freight by weight moves by truck alone and 8 percent by rail. Measured in ton-miles (weight times distance), trucks carry 44 percent and rail 19 percent, because trains tend to go farther.<Citation index={2} />

<Diagram data={diagrams.share} />

A town can be part of every link, or only the last one. Either way, the links meet its streets.

## Why you should care

<div class="cw-tiles">

- **Safety.** In 2023, 5,472 people died in US crashes involving large trucks. Seven in ten were in other vehicles, and 674 were walking, biking or otherwise outside a vehicle.<Citation index={3} />
- **Air.** Across the United States, nitrogen dioxide, a traffic pollutant, averages nearly 20 percent higher right around warehouses.<Citation index={4} />
- **Street space.** A delivery truck with nowhere to stop uses the bike lane, the crosswalk or the travel lane.
- **Crossings.** A rail line or a truck road through town can split homes from schools and shops.

</div>

## Safer trucks and safer corners

A truck driver sits high, behind a long hood or a deep dashboard, with areas close to the cab out of view. Two vehicle fixes help.

**Direct vision** means lower seats, bigger windows and glass doors, so the driver sees a person directly and not only in a mirror or camera. London's rule is one example, and the European Union has since written direct vision into its vehicle safety rules.<Citation index={1} />

**Side guards** are panels or rails that close the gap between a truck's front and rear wheels. About half of people on bikes and a quarter of people walking who are killed by trucks first hit the side of the truck. After Britain required side guards, a study found that the share of these side crashes that were deadly fell 61 percent for people biking and 20 percent for people walking.<Citation index={5} /> That study compared years before and after, so other changes may share the credit.

<Diagram data={diagrams.sideGuards} />

Streets matter as much as trucks. A turning trailer cuts inside the path of the cab. A very wide corner lets every car turn fast, and a very tight one pushes a trailer over the curb. The Commonway System's answer is a small corner with a **truck apron**: a raised, textured strip that a trailer can roll over but a car won't take at speed. [Curb (ELM-CRB-01)](/patterns/elements/curb/) and [Industrial Collector (COL-IND-03)](/patterns/collectors/industrial-collector/) give the details.

## Truck routes

A **truck route** is a network of streets a town asks heavy trucks to use. A good one links the highway, the rail yard, the port and the industrial district without passing through the places where people gather. The streets on it are then built for the job, with corners, pavement and crossings to match. Portland, Oregon, keeps a citywide freight plan and classifies its streets for trucks.<Citation index={6} />

The Commonway System's own advice is to draw the route before drawing the corners. Then a wide turning path goes only where big trucks actually need it, and other streets can stay small.

## Deliveries, day and night

Delivering at night or early in the morning moves trucks away from rush hour. New York City's off-hour delivery program had nearly 150 Manhattan businesses by 2013. Its researchers reported night travel speeds twice the daytime speeds, and stops that shrank from about two hours to about 30 minutes.<Citation index={7} />

The catch is noise. A British government-backed test ran quiet night and early-morning delivery trials at four stores. Residents did complain, and the complaints could be resolved. The loudest noise came mainly from the truck itself, such as maneuvering and idling, while better behavior at the dock helped only a little.<Citation index={8} /> Night delivery is a deal with the neighbors, with quiet equipment and a way to end it if it fails.

## Warehouses and the air next door

Warehouses draw trucks, and trucks cluster where they load. The national satellite study found more pollution where warehouses have more loading docks and parking spaces. It also found that neighborhoods with warehouses have larger Hispanic and Black populations than the national median.<Citation index={4} />

A major review by the Health Effects Institute found high or moderate-to-high confidence that long-term exposure to traffic pollution is linked to new asthma in children and adults, and to early death.<Citation index={9} /> That review covers traffic as a whole, not warehouses alone.

California's air regulator advises against putting new homes, schools or other sensitive places within 1,000 feet of a distribution center that draws more than 100 trucks a day.<Citation index={10} /> It is advice from 2005, not a law. The same logic runs in reverse: don't put the next big warehouse beside homes.

## What the Commonway System does

<div class="cw-fields">

**Streets for trucks.** [Industrial Collector (COL-IND-03)](/patterns/collectors/industrial-collector/) is designed around truck movement and loading, with the bike lane next to the sidewalk, away from the travel lanes.

**Main streets are not highways.** The guidebook discourages routing a US or state highway along a town's main street, and encourages towns that have one to find ways to move away from that setup. See [Main Street (LOC-MST-05)](/patterns/local-streets/main-street/).

**Rail.** [Freight Railroad (TRN-FRR-03)](/patterns/transit/freight-railroad/) covers the line. [Railroad Grade Crossing](/patterns/intersections/railroad-grade-crossing/) covers where streets and paths meet it: close or separate the crossings that aren't needed, and keep a way across for people walking and biking.

**Water.** [Ferry Route (TRN-FER-04)](/patterns/transit/ferry-route/) covers service across water.

**The curb and the last mile.** A [Loading Zone (FAC-LDZ-16)](/patterns/facilities/loading-zone/) gives deliveries a legal place to stop. A [Neighborhood Delivery Hub (FAC-NDH-17)](/patterns/facilities/neighborhood-delivery-hub/) is a place where parcels change to smaller vehicles, carts or cargo bikes, or wait to be picked up.

</div>

<Diagram data={diagrams.streets} />

## Fair questions

**Won't limiting trucks raise prices and hurt business?**
Goods still need to arrive. A truck route, a loading space and a known delivery window can make trips easier for the carrier, as New York's shorter stops show.<Citation index={7} /> A blanket ban can just push trucks onto other streets, so plan where they will go first.

**Why not put freight on trains?**
Rail already carries much of the long-distance load.<Citation index={2} /> It rarely reaches the shop door, so trucks remain at both ends.

**Is this only a big-city issue?**
No. A small town with one state highway and one grain elevator has the same questions: which way trucks go, where they turn, and where people cross.

## What you can do

<div class="cw-ranked">

1. **Find the map.** Ask your town or state transportation department for its truck route map, and see which streets it uses near schools and shops.
2. **Watch a delivery.** Note where trucks stop at busy times. If it is a bike lane or crosswalk, ask for a loading zone.
3. **Ask about the fleet.** Ask whether city trucks and contractors have side guards and high-vision cabs.
4. **Read warehouse proposals for truck counts.** Ask how many trips a day, which streets they use, and how close the nearest home is.

</div>

<RelatedMedia id="/guide/freight-network/" />

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Transport for London. Road Safety Week release on the Direct Vision Standard, November 2025.](https://tfl-newsroom.prgloo.com/news/pedestrian-cyclist-and-motorcyclist-deaths-and-serious-injuries-in-collisions-with-hgvs-fall-50-per-cent-under-mayors-lorry-safety-scheme) The agency that runs the rule reporting on it.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Congressional Research Service. _Surface Freight Transportation: Modal Options_. R48594, July 9, 2025.](https://www.everycrsreport.com/files/2025-07-09_R48594_b6d0435bfcdc1aaa459e8cfbef7eed8acc579614.html) Read on EveryCRSReport, which republishes CRS reports.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [National Highway Traffic Safety Administration. _Large Trucks: 2023 Data_. Traffic Safety Facts, DOT HS 813 717, April 2025.](https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813717)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Kerr, Gaige Hunter, et al. "Air Pollution Impacts from Warehousing in the United States Uncovered with Satellite Data." _Nature Communications_, 2024.](https://pmc.ncbi.nlm.nih.gov/articles/PMC11269699/)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Volpe National Transportation Systems Center. _Truck Sideguards for Vision Zero_. Prepared for New York City.](https://www.nyc.gov/assets/dcas/downloads/pdf/fleet/Volpe-Final-Report-on-Truck-Sideguards-for-Vision-Zero.pdf) The British figures come from a 2005 Transport Research Laboratory study, which was not read.
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Portland Bureau of Transportation. _2040 Portland Freight Plan_, executive summary.](https://www.portland.gov/transportation/planning/2040freight/documents/2040freight-executive-summary-0/download)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Rensselaer Polytechnic Institute. News release on New York City's off-hour delivery program, September 16, 2013.](https://news.rpi.edu/content/2013/09/16/hour-truck-deliveries-manhattan-reduce-traffic-empower-business-owners) The university that led the research.
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [Transport & Travel Research Ltd. _Quiet Deliveries Demonstration Scheme: Final Project Report_. UK Department for Transport, May 2011.](https://assets.publishing.service.gov.uk/media/5a78debc40f0b62b22cbd73a/quiet-deliveries-demo-scheme-final-project-report.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Health Effects Institute. _Systematic Review and Meta-analysis of Selected Health Effects of Long-Term Exposure to Traffic-Related Air Pollution_. Special Report 23, executive summary, 2022.](https://www.healtheffects.org/system/files/hei-special-report-23-executive-summary_1.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [California Air Resources Board. _Air Quality and Land Use Handbook: A Community Health Perspective_, 2005.](https://ww2.arb.ca.gov/sites/default/files/2023-05/Land%20Use%20Handbook_0.pdf)
