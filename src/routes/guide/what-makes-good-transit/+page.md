---
title: What Makes Good Transit
description: "Why people choose and trust some buses and trains and not others: how often they come, how long they run, whether they're on time, and how well they connect."
date: 2027-01-01
llms: "A beginner's guide to good public transit, opened through Houston's 2015 overnight bus network redesign and its mixed results. Covers frequency, hours, reliability, speed, walkable and accessible stops, transfers and one fare, and dignity; the evidence on ridership (about 5 percent more riders per 10 percent more frequency, about 4 percent per 10 percent lower fares, and Tallinn's free fares); the choice between ridership and coverage; a table matching each kind of transit to its job and its pattern; the Swiss timed-transfer network; and fair questions on empty buses, cost and safety."
---

<script>
  import { Citation, Diagram, EvidenceChip, RelatedMedia } from '$lib/theme/components'
  import * as diagrams from '$lib/data/guide-diagrams/what-makes-good-transit'
  import RidershipCoverage from '$lib/theme/components/diagrams/RidershipCoverage.svelte'
  import SceneChoices from '$lib/theme/components/diagrams/SceneChoices.svelte'
</script>

_Why people trust some buses and trains, and skip others_

<SceneChoices data={diagrams.opening} />

In the early hours of August 16, 2015, nearly every bus route in Houston changed.<Citation index={1} /> The old network had run mostly in and out of downtown. The new one was closer to a grid, with far more service on nights and weekends.<Citation index={2} />

The main goal was simple: buses that come often. Before the change, fewer than 30 percent of riders could use routes that ran at least every 15 minutes, seven days a week. The draft plan aimed for 73 percent.<Citation index={3} />

A year later, local bus ridership was up 34 percent on Sundays and 13 percent on Saturdays. On weekdays it was down 1 percent, while light rail, which had also just grown, rose 14 percent.<Citation index={2} /> Oil prices had fallen too, costing the city jobs.<Citation index={1} /> The agency had hoped for 20 percent more riders after two years.<Citation index={3} /> No study was found that settles whether it got there.

So no miracle. But the biggest gains came on weekends, when service grew most.<Citation index={1} /><Citation index={2} />

## Why you should care

<div class="cw-tiles">

- **If you ride,** good transit gives you your time back and lets you stop planning the day around a schedule.
- **If you can't drive,** it decides which jobs, clinics and friends you can reach.
- **If you never ride,** you still depend on people who do, and you have another way when the car is in the shop.
- **If you pay taxes,** the same money can buy a network people use or one they avoid.

</div>

## What riders need

<Diagram data={diagrams.needs} />

<div class="cw-options">

**It comes often.** With a bus every 10 or 15 minutes, you can just go. With one an hour, you plan your life around it. One useful standard is every 15 minutes, 15 hours a day, 7 days a week.<Citation index={1} /><Citation index={3} />

**It runs when you do.** A bus that takes you to a late shift but not home is no use.

**It shows up on time.** Uncertainty makes a wait feel longer. A British review suggests, from limited evidence, that a 5-minute average wait that often swings by 2.5 minutes feels like a 7.5-minute one.<Citation index={4} />

**It isn't stuck in traffic.** A [bus lane](/patterns/elements/bus-lane/) and [signals that favor the bus](/patterns/elements/transit-signal-priority/) make trips faster and steadier.

**You can walk to it.** In Montreal, 85 percent of people walking from home to a bus went no farther than about 1,720 ft (524 m), and to commuter rail about 4,130 ft (1,259 m).<Citation index={5} /> Most round trips use stops on both sides of the street, so every stop needs a safe crossing.

**Changing is easy.** The British review found a change of bus, counting the walk and wait, felt as bad as about 21 extra minutes on board. It can be much less where service is frequent.<Citation index={4} /> Short walks, short waits and one fare for the whole trip shrink that cost. Houston moved to a three-hour ticket for fare card users, with free transfers in any direction.<Citation index={6} />

**Everyone can use it.** That means step-free stops and vehicles, a clear sidewalk to the stop, and announcements people can both hear and see. US agencies that run regular routes must also offer comparable service to people whose disabilities keep them from using those routes, with exceptions such as commuter trains.<Citation index={7} /> [On-Demand and Disability Transit](/patterns/transit/on-demand-disability-transit/) covers it.

**It treats you with respect.** A seat, shade, light, a clean vehicle, and a sign that tells the truth about the next bus. ([Transit Shelter](/patterns/facilities/transit-shelter/))

</div>

Land use matters too. Across many studies, transit use is tied most closely to how near people are to a stop and how well the streets connect, with a mix of homes and shops next.<Citation index={8} />

<RelatedMedia id="/guide/what-makes-good-transit/" />

## What brings riders

| Change | What tends to happen |
| --- | --- |
| 10 percent more frequent | About 5 percent more riders, averaged over many studies.<Citation index={9} /> A newer study of four US bus systems found about 7 to 8 percent on weekdays.<Citation index={10} /> |
| 10 percent more hours or miles of service | About 7 percent more riders<Citation index={9} /> |
| 10 percent lower fares | About 4 percent more riders.<Citation index={9} /> In a few British studies the long-run effect on buses was larger, about 10 percent.<Citation index={4} /> |

These are averages, and single cities vary widely.<Citation index={9} /> Service gains tend to be larger where buses are rare now, such as evenings and Sundays.<Citation index={4} /> A study of 25 North American transit systems from 2002 to 2015 found the amount of service was the biggest factor in ridership, though fares mattered too.<Citation index={11} />

**What about free fares?** Tallinn, Estonia, made transit free for its residents in 2013. Within a year, transit trips rose 14 percent and car trips fell 10 percent. But walking trips fell 40 percent, and the total distance people drove went up.<Citation index={12} /> Free fares help people who struggle to pay. They don't make the bus come sooner, and the lost money has to be replaced or service shrinks.

:::note
If money is short, the Commonway System's own advice is to run useful service first, and offer low or free fares to people who need them.
:::

## The choice every agency makes

With a fixed budget, an agency can aim for two different things.<Citation index={13} />

- **Ridership.** Put buses where the most people are, and run them often. More people ride, but some places get nothing.
- **Coverage.** Spread the buses so that everyone is near a stop. Nobody is left out, but every bus is infrequent and fewer people ride.

Both are fair goals, and there is no technical answer. It depends on what your town values.<Citation index={13} /> Houston moved from about 55 percent of its service aimed at ridership to about 75.<Citation index={1} /> The Commonway System's own advice: pick the split in public, write it down, and judge each route by the goal it was given.

<RidershipCoverage />

## The right vehicle for the job

A bus that comes often beats a train that doesn't. The matches below are the Commonway System's own summary; each pattern has the details.

| Kind | Good for | Watch for | Pattern |
| --- | --- | --- | --- |
| **Bus** | Almost any town. Cheap to start and easy to change | Gets stuck in traffic without help | [Local Transit](/patterns/local-streets/local-transit/), [Collector Transit](/patterns/collectors/collector-transit/) |
| **Bus in its own lanes** | Busy main routes | Needs street space for most of the route | [Arterial Transit](/patterns/arterials/arterial-transit/) |
| **Streetcar and light rail** | Busy routes where a town is ready to build around the line | Costs more, and is as slow as traffic if it shares the lane | [Transit Alignment Corridor](/patterns/corridors/transit-alignment-corridor/), [Arterial Transit](/patterns/arterials/arterial-transit/) |
| **Metro** | The busiest routes in big cities | Very costly, and takes years | [Metro Line](/patterns/transit/metro-line/) |
| **Commuter rail** | Suburbs and nearby towns | Often runs only at rush hour; all day is better | [Freeway-scale Transit](/patterns/freeways/freeway-transit/) |
| **Intercity rail** | Trips between cities | Needs good local transit at each end | [Intercity and High-Speed Rail](/patterns/transit/intercity-high-speed-rail/) |
| **Ferry** | Water with no bridge, or a long way around | Weather, and docks far from where people live | [Ferry Route](/patterns/transit/ferry-route/) |
| **Urban cable car** | Steep hills, valleys and rivers | Hard to add stops or branches later | [Urban Cable Car](/patterns/transit/urban-cable-car/) |
| **Funicular** | One short, steep hill | Serves only that hill | [Funicular](/patterns/transit/funicular/) |
| **On-demand van** | Sparse areas, and riders who can't use the bus | Each van carries few people, so more riders means more vans | [On-Demand and Disability Transit](/patterns/transit/on-demand-disability-transit/) |

<Diagram data={diagrams.vehicles} />

## How a whole country fits together

Switzerland planned its trains around the connections. In 1982 it began running trains on a repeating, regular pattern nationwide.<Citation index={14} /> Then it set out to cut the trip between main hubs to just under an hour, and built new track only where that or a bottleneck required it.<Citation index={15} />

Trains can then reach a hub together, wait a few minutes while people change, and leave together.<Citation index={14} /> The plan was for most of the time saved to come from shorter waits, not top speed.<Citation index={15} />

By law, a single ticket covers the whole trip, even across different train and bus companies.<Citation index={16} />

The timetable that took effect in December 2004 added 12 percent more train service. Within six months, long-distance traffic was up 7.5 percent, and 11 percent on routes such as Bern to Zurich, where new track also cut the trip.<Citation index={17} /> The cost is that hubs fill up all at once, and a small delay can spread through the network.<Citation index={14} />

A US county can borrow the idea with buses. Where they run only every 30 or 60 minutes, have them meet at one [Transit Hub](/patterns/facilities/transit-hub-station/) at the same minute each hour.

## Fair questions

**Why do I see so many empty buses?**
Some routes are run for coverage, so that people with no other choice can still get around. Others are near the end of the line, or heading back against the rush. Ask what the route is for.

**Shouldn't transit pay for itself?**
It rarely does, and it isn't designed to.<Citation index={11} /> The useful question is what the town gets for the money, such as people who can reach work without a car.

**Is it safe?**
Far safer than driving, by deaths. From 2000 to 2009, people in cars and light trucks died at a rate of about 7.3 per billion passenger miles. On buses of all kinds it was about 0.1, and on urban rail about 0.2 (2002 to 2009), a figure that includes violence on board.<Citation index={18} /> The data is older and leaves out the walk to the stop. Feeling safe matters too.

<Diagram data={diagrams.safety} />

**Will it fix traffic?**
Not [by itself](/guide/induced-demand/).

**My town is too spread out. Is there any point?**
Yes, but choose. One frequent route along the busiest street, with safe crossings at every stop, can be worth more than five routes that come every hour.

## What you can do

- Ask your agency what share of its service is for ridership and what share is for coverage.
- Ask how many people live within a short walk of a bus that comes every 15 minutes, all day, every day.
- Ask for a safe crossing at your stop. [How Road Changes Actually Happen](/guide/make-it-happen/) shows who decides.
- When a new line is proposed, first ask how often it will run.

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Walker, Jarrett. Houston posts, August 2015 to June 2016. _Human Transit_.](https://humantransit.org/category/houston) The author led the design of the network.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> ["A Year After Houston's Bus Network Redesign, Ridership Is Up." _Streetsblog USA_, August 17, 2016.](https://usa.streetsblog.org/2016/08/17/a-year-after-houstons-bus-network-redesign-ridership-is-up) Quotes Rice University's Kinder Institute and METRO figures for June 2015 to June 2016.
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Metropolitan Transit Authority of Harris County. "METRO Unveils Major Transit Proposal." News release, May 8, 2014.](https://content.govdelivery.com/accounts/TXMETRO/bulletins/b69b19)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Paulley, Neil, et al. "The Demand for Public Transport: The Effects of Fares, Quality of Service, Income and Car Ownership." _Transport Policy_ 13, no. 4 (2006): 295–306.](https://eprints.whiterose.ac.uk/id/eprint/2034/1/ITS23_The_demand_for_public_transport_UPLOADABLE.pdf) Mostly British studies; author's copy read.
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [El-Geneidy, Ahmed, et al. "New Evidence on Walking Distances to Transit Stops." _Transportation_ 41, no. 1 (2014): 193–210.](https://econpapers.repec.org/RePEc:kap:transp:v:41:y:2014:i:1:p:193-210) Only the abstract was read.
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Metropolitan Transit Authority of Harris County. "New Report Shows Year-to-Year Boardings Up 11 Percent." News release, December 18, 2015.](https://content.govdelivery.com/accounts/TXMETRO/bulletins/129f76f)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [_Requirement for Comparable Complementary Paratransit Service_. 49 C.F.R. § 37.121.](https://www.law.cornell.edu/cfr/text/49/37.121)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [Ewing, Reid, and Robert Cervero. "Travel and the Built Environment: A Meta-Analysis." _Journal of the American Planning Association_ 76, no. 3 (2010): 265–94.](https://ideas.repec.org/a/taf/rjpaxx/v76y2010i3p265-294.html) Only the abstract was read.
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Handy, Susan, Kristin Lovejoy, Marlon G. Boarnet, and Steve Spears. _Impacts of Transit Service Strategies on Passenger Vehicle Use and Greenhouse Gas Emissions_. Policy brief. California Air Resources Board, 2013.](https://ww2.arb.ca.gov/sites/default/files/2020-06/Impacts_of_Transit_Service_Strategies_on_Passenger_Vehicle_Use_and_Greenhouse_Gas_Emissions_Policy_Brief.pdf) Summarizes TCRP Report 95, chapters 9, 10 and 12, which could not be opened, and two later studies. Many of the underlying studies are decades old.
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Berrebi, Simon J., Sanskruti Joshi, and Kari E. Watkins. "On Bus Ridership and Frequency." Preprint, 2020; later accepted by _Transportation Research Part A_.](https://arxiv.org/pdf/2002.02493) Portland, Miami, Minneapolis–St. Paul and Atlanta.
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [Boisjoly, Geneviève, Emily Grisé, and Ahmed El-Geneidy. "Service Matters: Examining Ridership Trends in 25 North American Cities Over Time." TransitCenter, May 29, 2018.](https://transitcenter.org/service-matters/) The authors' own summary of their study; the journal article was not read.
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [Cats, Oded, Yusak O. Susilo, and Triin Reimal. "The Prospects of Fare-Free Public Transport: Evidence from Tallinn." _Transportation_ 44, no. 5 (2017): 1083–1104.](https://link.springer.com/article/10.1007/s11116-016-9695-5)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Walker, Jarrett. "Basics: The Ridership–Coverage Tradeoff." _Human Transit_, February 26, 2018.](https://humantransit.org/2018/02/basics-the-ridership-coverage-tradeoff.html)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Lüthi, Marco. "Optimizing Traffic Flow in Heavily Used Railway Networks: Influence Factors and Potential Strategies." 8th Swiss Transport Research Conference, October 2008.](https://www.strc.ch/2008/2008_Luethi_Rescheduling.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [Perrin, Nicolas. "Impuls 97: Bahn 2000's First Wave." _Railway Gazette International_, May 1, 1997.](https://www.railwaygazette.com/news/impuls-97-bahn-2000s-first-wave/28142.article) The author was a deputy manager of the program at Swiss Federal Railways.
16. <span id="ref-16"></span><EvidenceChip tier="legal" /> [Federal Office of Transport (Switzerland). "Fares and Passenger Rights." June 10, 2025.](https://www.bav.admin.ch/en/fares-and-passenger-rights)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> ["Bahn 2000 Off to a Good Start." _Railway Gazette International_, June 1, 2007.](https://www.railwaygazette.com/in-depth/2007/06/01/bahn-2000-off-to-a-good-start/)
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [Savage, Ian. "Comparing the Fatality Risks in United States Transportation across Modes and over Time." _Research in Transportation Economics_ 43, no. 1 (2013): 9–22.](https://faculty.wcas.northwestern.edu/ipsavage/436-manuscript.pdf) Table 2; author's copy read.
