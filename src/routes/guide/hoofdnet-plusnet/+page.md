---
title: Hoofdnet and Plusnet
description: How Dutch cities plan a separate best network for walking, biking, transit and driving, how they decide who goes first where the networks cross, and how a US town could do the same.
date: 2027-01-01
llms: Explains Hoofdnet (main network) and Plusnet (plus network), the Dutch practice of drawing a separate network for walking, biking, public transport and cars, then deciding in advance who goes first where they meet. Covers Amsterdam's two levels, Utrecht's three steps and city zones, how the method differs from US functional classification and from an order of priority, Seattle's 2024 plan as a US parallel, the thin evidence, and a six-step version for a US town. The Commonway System draws on this method; it is not part of the system.
---

<script>
  import { Citation, Diagram, EvidenceChip, RelatedMedia } from '$lib/theme/components'
  import TownNetworks from '$lib/theme/components/diagrams/TownNetworks.svelte'
  import SceneChoices from '$lib/theme/components/diagrams/SceneChoices.svelte'
  import * as diagrams from '$lib/data/guide-diagrams/hoofdnet-plusnet'
</script>

_Draw a best network for each way of getting around, then decide who goes first where they meet_

<SceneChoices data={diagrams.opening} />

In March 2014, Amsterdam explained a problem to the Dutch government. Many of its older streets were too narrow to give every way of getting around the space it needed.<Citation index={1} /> On the busiest bike routes, 1,500 to 3,500 people rode past in the two evening peak hours, often where the space for biking was tightest.<Citation index={1} />

The city couldn't widen those streets. So it had stopped asking each one to do everything. It drew a separate "plus network" for walking, biking, transit and driving, and let those maps lead when it rebuilt a street or set priorities for managing traffic.<Citation index={1} />

Many American towns face the same squeeze, and settle it one street at a time.

## What the words mean

_Hoofdnet_ is Dutch for "main network." _Plusnet_ is "plus network," the level above it. Amsterdam's council adopted maps of both on January 24, 2018.<Citation index={2} />

| Network | Plusnet | Hoofdnet |
| --- | --- | --- |
| **Walking** | Streets for both walking through and spending time<Citation index={3} /> | Mostly through routes, such as the way to a station<Citation index={3} /> |
| **Biking** | The main through routes between districts and to nearby towns. The goal is a separate bike path, or a bicycle street where cars are guests<Citation index={4} /> | A finer network reaching homes, jobs and shops. The goal is a separate path, a wide bike lane or a quiet street at 30 km/h (about 20 mph)<Citation index={4} /> |
| **Driving** | The top car routes | The other main car routes. Both levels run only on the city's larger roads, not on ordinary home streets<Citation index={5} /> |
| **Transit** | The top transit routes<Citation index={6} /> | The other main transit routes<Citation index={6} /> |

Two details matter. Every street in Amsterdam is part of the walking network; the two levels only mark where walking gets extra space and comfort.<Citation index={3} /> And cars get a best network too. This isn't a plan to get rid of them.

Plusnet is Amsterdam's word. Utrecht does a similar job with main bike routes and main networks for cars, buses and trams.<Citation index={7} />

## Why you should care

<div class="cw-tiles">

- **Your bike route connects.** A network is planned from end to end, not wherever a street happens to have room.
- **Your bus moves.** Transit gets streets where it comes first, not a share of every traffic jam.
- **Your street gets a clear job.** People can see what it's for before the design is drawn.
- **Arguments happen once.** The town settles who goes first on a map, before each repaving starts the fight again.

</div>

## When the networks collide

Drawing the maps is the easy half. Lay them over each other, Utrecht's plan says, and they cross all over the city, so choices have to be made again and again.<Citation index={7} /> Both cities wrote down how.

<TownNetworks />

### Utrecht: three steps, then the place

For a crossing that can't serve everyone well, Utrecht works through three steps in order:<Citation index={7} />

1. Redesign the crossing or retime its signals for the people who should go first.
2. If that isn't enough, steer some traffic to other routes.
3. If it still doesn't work, take one way of getting around out of that crossing.

<Diagram data={diagrams.utrecht} />

Who goes first depends on where you are:<Citation index={7} />

- **In the busiest centers,** people walking come first. Cars never have priority there, or in any 30 km/h area.
- **Elsewhere,** busy main bike routes get frequent, short greens, often twice per signal cycle.
- **Trams** get a green on arrival everywhere, unless they come so often that nobody else would get a turn.
- **Drivers** wait longer. The plan's reason is that cars take a lot of room, cause nuisance, and already offer a fast, comfortable trip. It still times signals so the main car routes stay quicker than cutting through neighborhoods.

Priority means something different for each. For walking it is a short wait and a direct path. For biking it is a steady ride. For transit it is not stopping between stops.<Citation index={7} />

<Diagram data={diagrams.priority} />

### Amsterdam: weigh the street

Some streets sit on a top bike route and are also full of shops and people on foot. Amsterdam counts everyone, checks how much traffic is only passing through, and talks with residents and businesses.<Citation index={4} /> It builds a bicycle street only on the bike Plusnet, where bikes outnumber cars at least two to one and more than about 250 pass in the busiest hour, or are expected to. It prefers not to mix those streets with buses.<Citation index={4} />

The city is frank about the limits. Where sidewalks are narrow, one street can't be both a fast bike route and a place to linger.<Citation index={4} />

The rule also protects cars. When Amsterdam studied a bike crossing of one busy street, it set a condition: no harm to that street's role on the car Plusnet.<Citation index={8} />

The maps reached daily work as well. Under rules in force until October 2024, street work in Amsterdam was graded by which networks it touched, and short jobs on main networks had to avoid peak hours.<Citation index={6} />

## How it differs from US practice

American road agencies sort roads on one scale. Arterials mostly move traffic, local streets mostly give access to property, and collectors do some of both.<Citation index={9} /> The Federal Highway Administration notes that this sorting has traditionally been about the movement of vehicles.<Citation index={9} />

| Tool | The question it answers | What it can't tell you |
| --- | --- | --- |
| **[Functional classification](/guide/street-types/)** | How much does this road move traffic, and how much does it give access? | Where the best bike or bus route goes |
| **Order of priority** on a pattern page | Who comes first on this type of street? | Whether this street is the right one for the bus |
| **Plus networks** | Which streets are the best route for each way of getting around? | What the finished street should look like |

They work together. Amsterdam also sorts its streets by their job for car traffic, under the national road safety approach, and lays the other networks on top.<Citation index={4} /> [Link and Place](/guide/link-and-place/), a British method, adds one more question: how much is this street a route, and how much a place to be?

The idea isn't foreign to the US, where planners call it a layered network.<Citation index={10} /> Seattle's 2024 transportation plan laid its networks over each other and compared them with the real width of its streets. Where one street can't hold everything, one of its answers is to spread the jobs over several nearby streets or alleys, with safety first.<Citation index={11} />

## How strong is the evidence

:::note
The method is good practice, not a proven treatment. No study was found that measured crashes, travel or traffic before and after a city adopted it.
:::

It is also slow. Amsterdam began its bike Plusnet in 2013 and said that building it all at once wasn't realistic, for practical and money reasons. It is widened as streets are rebuilt. In 2016, 34 percent of the bike routes on the central part of that network were at least 2.5 meters (about 8 ft) wide. The goal was 50 percent by 2025.<Citation index={8} />

The evidence is stronger for the pieces. Each pattern page gives its own.

## What the Commonway System does

The Commonway System draws on this method. It isn't part of the system, and no pattern requires it.

The two fit together simply. A network map says which street should carry the main bike route or the bus. A pattern says how to build it: a [Bicycle Boulevard](/patterns/local-streets/bicycle-boulevard/), an [Arterial Transit](/patterns/arterials/arterial-transit/) street, a [Main Street](/patterns/local-streets/main-street/).

One difference is firm. In this guidebook, a street's place on a map never lowers its safety. A street off the bike network still needs a safe speed, sidewalks and safe crossings.

## How a US town could do it

These steps are the Commonway System's own, adapted from the Dutch and Seattle examples.

1. **Mark where people go.** Schools, shops, jobs, parks, clinics, stations.
2. **Draw one map at a time.** Start with walking, then biking, transit, trucks and cars. For each, draw the best network as if the others didn't exist. Keep the top level short.
3. **Find the gaps.** A network with a missing bridge or an unsafe crossing isn't a network yet.
4. **Lay the maps together.** Mark every street that is on two or more top networks, and write down its real width.
5. **Settle each overlap.** Try these in order: fit both safely; move one to a parallel street that is just as direct; lower the speed and volume so they can share; or decide who waits, and say why. Don't send people walking or biking on a long detour to save drivers time.
6. **Adopt it and use it.** Check the map at every repaving, signal retiming and development review. That is when most changes are cheapest.

A small town may need only an evening, a large paper map and a few markers to start. Include people who don't drive, and your fire and bus services.

## Fair questions

**Isn't this just a bike plan?**
No. A bike plan on its own doesn't say what happens where the bike route meets the bus route. That answer is the point.

**Does driving lose?**
It loses first place on some streets and keeps it on others. Cars have their own plus network in Amsterdam, and the city protects it.<Citation index={8} />

**What about streets on no top network?**
Those are most streets. They stay quiet and local, and people still walk on all of them.

**Does my state have to agree?**
On a state road, yes. A town map can't change a state highway by itself, but it gives you a clear request to bring. See [How Road Changes Actually Happen](/guide/make-it-happen/).

## What you can do

- Ask your town whether its bike, transit, truck and street plans have ever been laid on one map.
- Ask which streets are on two of them, and who goes first there.
- Before the next repaving, ask which network the street belongs to.
- Ask to have the answer adopted. [Legal & Planning Mechanisms](/guide/legal-planning-mechanisms/) covers how, and [How Freight Moves](/guide/freight-network/) and [What Makes Good Transit](/guide/what-makes-good-transit/) cover two of the maps.

<RelatedMedia id="/guide/hoofdnet-plusnet/" />

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Gemeente Amsterdam. Letter from Alderman M. van Poelgeest to the Minister of Infrastructure and the Environment, March 24, 2014.](https://zoek.officielebekendmakingen.nl/blg-339254.pdf) In Dutch; page 2 and figure 7.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Gemeente Amsterdam. "Plusnetten en Hoofdnetten." Open data set, adopted by the city council January 24, 2018, updated March 29, 2022.](https://ckan.bertha.geodan.nl/dataset/amsterdam-open-geodata-233-plusnetten-en-hoofdnetten) In Dutch; read on a public data portal that copies the city's open data.
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Gemeente Amsterdam. _Omgevingsvisie gemeente Amsterdam_, section on walking networks. In force from February 27, 2026.](https://lokaleregelgeving.overheid.nl/CVDR757833) In Dutch.
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Gemeente Amsterdam. _Afwegingskader: Fietsstraten, Fietspaden & Fietsstroken_.](https://openresearch.amsterdam/image/2020/3/12/fietsstraten_paden_stroken.pdf) In Dutch; dated September 2019. It quotes the city's 2018 network policy (_Beleidskader Verkeersnetten_), which could not be opened itself.
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Gemeente Amsterdam. _Puccinimethode: Handboek Rood_, version 4, section 3.3.2. February 2024.](https://openresearch.amsterdam/image/2024/5/7/puccinimethode_handboek_rood_i.pdf) In Dutch.
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Gemeente Amsterdam. _Nadere Regels WIOR (2021)_, sections 2.2 and 3.6. In force April 8, 2021, to October 23, 2024.](https://lokaleregelgeving.overheid.nl/CVDR656374/1) In Dutch. The rules that replaced it were not read.
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht. _Mobiliteitsplan 2040_, pages 38–39 and 123–27. 2021.](https://omgevingsvisie.utrecht.nl/fileadmin/uploads/documenten/zz-omgevingsvisie/thematisch-beleid/verkeer-mobiliteit/2021-07-mobiliteitsplan-2040.pdf) In Dutch.
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [City of Amsterdam. _Long-Term Bicycle Plan 2017–2022_.](https://www.cistoustopou.cz/sites/default/files/archive/pages/files/2022-03/SAMP_A_P%C5%99%C3%ADloha%202_Amsterdam_long-term_bicycle_plan_2017-2022.pdf) English edition, read from a copy on a Czech transport site.
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [Federal Highway Administration. _Highway Functional Classification: Concepts, Criteria and Procedures_, 2023 edition, pages 4–6 and 43.](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> ["Planning Roadway Networks." Chapter 5 in _Multimodal Transportation Planning_. University of Texas at Arlington.](https://uta.pressbooks.pub/oertransportmultimodalplanning/chapter/chapter-5-planning-roadway-networks/)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation. _Seattle Transportation Plan, Part II: Technical Report_, pages II-11 to II-12 and II-20 to II-21. May 2024.](https://seattle.gov/documents/Departments/SDOT/STP/Part_II_INTRO.pdf)
