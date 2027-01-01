---
title: Freight Railroad
description: "Tracks for trains that carry goods, with the yards, sidings and terminals that go with them."
patternId: TRN-FRR-03
status: recommended
llms: "Tracks for trains that carry goods, with the yards, sidings and terminals that go with them. The Commonway System favors moving more freight by train, sets new homes at least 98 ft from a main line and about 1,000 ft from a major yard, and keeps waiting trains from blocking streets."
date: 2027-01-01
image: /patterns/trn-frr-03-freight-railroad.png
---

<script>
  import viewerData from '$lib/data/street-configs/trn-frr-03'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'

  const guidanceColumns = [
    { label: 'Commonway System', highlight: true },
    { label: 'Federal / State rules' },
    { label: 'US agency practice' },
    { label: 'Practice abroad' },
    { label: 'Dutch practice' },
  ]

  const guidanceRows = [
    {
      label: 'New homes beside a main line',
      cells: [
        { summary: 'At least 98 ft from the railroad\'s land, with a berm or wall.', content: ['At least 98 ft (30 m) from the railroad\'s property line to the building, with an earth berm or a crash wall between. This follows the Canadian guideline.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Canada: 98 ft from a main line, 49 ft from a branch.', content: ['Canada\'s guideline: 30 m (about 98 ft) from a main line and 15 m (about 49 ft) from a branch or spur. A crash wall or taller berm can reduce it.', { cite: 1 }] },
        { summary: 'A risk limit, and extra fire protection within about 98 ft.', content: ['No new homes, schools or hospitals inside the zone where the yearly risk of death from a dangerous goods crash tops 1 in a million.', { cite: 2 }, ' New buildings within 30 m (about 98 ft) of some lines get extra attention for fire.', { cite: 3 }] },
      ],
    },
    {
      label: 'Homes near a freight yard',
      cells: [
        { summary: '985 ft from any yard, 1,000 ft from a major one.', content: ['985 ft (300 m) from any freight yard, and 1,000 ft from a major service and maintenance yard.'] },
        { summary: 'California: 1,000 ft from a major yard.', content: ['California advises no new homes within 1,000 ft of a major service and maintenance yard, and limits and protections within a mile.', { cite: 4 }, ' It is advice, not law.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Canada: about 985 ft.', content: ['Canada\'s guideline: 300 m (about 985 ft).', { cite: 1 }] },
        { summary: 'Dangerous goods only at listed yards.', content: ['Wagons carrying dangerous goods may be handled only at listed yards.', { cite: 5 }] },
      ],
    },
    {
      label: 'Noise and horns',
      cells: [
        { summary: 'Test noise before building homes. Quiet zones once crossings are safe.', content: ['Study noise and vibration before building homes near the tracks. Set up a quiet zone once every crossing in it is safe enough.'] },
        { summary: 'A horn at every public crossing, unless in a quiet zone.', content: ['The horn sounds 15 to 20 seconds before each public crossing,', { cite: 6 }, ' at 96 to 110 decibels measured 100 ft ahead.', { cite: 7 }, ' A new quiet zone is at least half a mile long, with lights and gates at every public crossing.', { cite: 8 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'World Health Organization: 54 decibels over a day, 44 at night.', content: ['World Health Organization: average railway noise outside homes below 54 decibels over the whole day, with evening and night noise counted more heavily, and below 44 at night.', { cite: 9 }, ' Canada: a noise study within 300 m (about 985 ft) of a busy main line.', { cite: 1 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
      ],
    },
    {
      label: 'Blocked crossings',
      cells: [
        { summary: 'Keep waiting trains clear of streets. Build a way over or under.', content: ['Sidings go where a waiting train won\'t block a street. Where trains often block the only way across, build a link under or over the tracks, starting with the one people on foot need.'] },
        { summary: 'No federal limit, and state limits are usually struck down.', content: ['No federal law limits how long a train may block a crossing. Courts have generally found that federal law overrides state and local limits.', { cite: 10 }] },
        { summary: 'State and city limits of 5 to 20 minutes, rarely enforceable.', content: ['Many states and cities set limits of 5 to 20 minutes, which courts have generally not upheld.', { cite: 10 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
      ],
    },
    {
      label: 'Dangerous goods',
      cells: [
        { summary: 'Safest practical route, checked every year, with fire crews informed.', content: ['The safest practical route, checked every year. Fire departments along it know what moves and train for it.'] },
        { summary: 'Routes for the most dangerous goods compared every year.', content: ['Railroads carrying the most dangerous goods, such as explosives and gases that are poisonous to breathe, must study the risks of those routes every year and compare them with practical alternatives.', { cite: 11 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Limits by route, plus listed yards.', content: ['Some lines restrict or exclude dangerous goods, and only listed yards may handle them.', { cite: 5 }] },
      ],
    },
    {
      label: 'Passenger trains on freight track',
      cells: [
        { summary: 'Passenger trains first, with enough track for both.', content: ['Passenger trains go first, and the line gets enough passing track for both. See ', { href: '/patterns/transit/intercity-high-speed-rail/', label: 'Intercity and High-Speed Rail' }, '.'] },
        { summary: 'Amtrak trains go first.', content: ['Trains run by or for Amtrak have preference over freight trains, except in an emergency or where the Surface Transportation Board orders otherwise.', { cite: 12 }] },
        { summary: '10 of 43 Amtrak routes met the on-time standard.', content: ['In the last quarter of fiscal 2024, 10 of 43 Amtrak routes met the federal on-time standard.', { cite: 13 }] },
        { summary: 'European Union: a fast line for both costs more.', content: ['A new line built for both fast passenger trains and freight costs more to build.', { cite: 14 }] },
        { summary: 'Freight is steered to its own line.', content: ['As much freight as possible uses a freight line, the Betuweroute, which frees room for passenger trains elsewhere.', { cite: 15 }] },
      ],
    },
    {
      label: 'Electric freight trains',
      cells: [
        { summary: 'Busiest lines first, and yards near homes.', content: ['Overhead wires on the busiest lines first, and battery engines in yards near homes.'] },
        { summary: 'Federal study: wires suit busy lines, batteries quiet ones.', content: ['A study for the Federal Railroad Administration found overhead wires suit busy lines and batteries suit light ones. Sharing the cost with utilities and public agencies is critical.', { cite: 16 }] },
        { summary: 'No large US freight railroad has done it at scale.', content: ['None of the largest US freight railroads has electrified its lines at scale. The cost at the start and the risk are the main reasons.', { cite: 16 }] },
        { summary: 'World: about half of rail freight moves by electricity.', content: ['About half of the world\'s rail freight is moved by electricity.', { cite: 17 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
      ],
    },
  ]
</script>

Tracks for trains that carry goods, and the yards, sidings and terminals that go with them. They do a job that trucks do worse, and they need careful handling where people live beside them.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="transit" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" />

Compact, Urban and Core places are edge cases. Many older towns grew up around a freight line that still runs through the center. New yards and terminals don't belong there. These tags are the Commonway System's own judgment.

</div>

## Layered guidance across sources

US railroads answer mostly to federal law, so a town has little control over the trains. It has much more control over what gets built beside them.

<GuidanceTable columns={guidanceColumns} rows={guidanceRows} caption="Freight railroad guidance from the Commonway System, federal and state rules, US agencies, practice abroad and Dutch practice" />

## Design notes

### Why more freight should go by train

- **Energy:** as a world average, a train uses about one-eighth of the energy a truck does to move the same load the same distance.<Citation index={17} />
- **Crashes:** in Europe, crash costs for the same work were 1.3 cents by heavy truck and 0.1 by train (euro cents for each tonne moved a kilometer, 2016).<Citation index={18} />
- **All harm together:** adding crashes, air pollution, climate, noise and more, heavy trucks cost 4.2 cents, diesel trains 1.8 and electric trains 1.1.<Citation index={18} />
- **Noise is the exception.** Trains did no better than trucks.<Citation index={18} />

Trains do best with heavy loads going a long way. North America already moves over 30% of its surface freight by rail.<Citation index={17} /> Trucks still cover the first and last miles and most short trips. [The freight network](/guide/freight-network/) shows how the two fit together.

### Homes beside the tracks

The Commonway System uses Canada's guideline as a starting point for new homes. Distances run from the railroad's property line to the building.<Citation index={1} />

| Beside | New homes start at | Earth berm |
| --- | --- | --- |
| Freight yard | 985 ft | No height given |
| Main line | 98 ft | About 8 ft high, or 6.5 ft on a less busy one |
| Branch line or spur | 49 ft | About 6.5 ft on a branch, none on a spur |

The space between isn't wasted. Streets, parking, garages and yards can go there. On a tight site, a crash wall can take the place of some of the distance. Noise is studied within about 985 ft of a busy main line, and vibration within about 245 ft.<Citation index={1} />

These rules are for new buildings. They are not a reason to clear homes that are already there. Those need quieter track, sound walls or better windows first.

### Horns and quiet zones

Federal law makes the train sound its horn before nearly every public street crossing.<Citation index={6} /> A town can ask for a quiet zone, where horns stay silent unless there is danger. Every public crossing in it needs lights and gates, and usually more protection to make up for the lost warning.<Citation index={8} /><Citation index={19} />

There is a reason for the noise. A 1995 federal study found 84% more collisions at crossings where horns were banned than at similar ones where they weren't. How many lives the 2005 horn rule has saved is unclear, because crossing deaths were already falling.<Citation index={19} /> Closing or separating crossings is the better cure, because it removes the danger and the noise together. [Railroad Grade Crossing](/patterns/intersections/railroad-grade-crossing/) has the order to try things in.

### Trains that block the way

In small towns, one crossing may be the only way over the tracks for miles. When a train stops on it, people may climb through the train. No federal law limits how long that may last, and courts have generally struck down state and local limits.<Citation index={10} /> What works is physical: sidings away from streets, and a link under or over the tracks where a stopped train closes the only way across.

### People on the tracks

In 2024, 963 people died on US railroads. Most were walking on the tracks where they weren't allowed, or were hit at a crossing. Trespassing deaths for each mile trains run have nearly doubled since 2015.<Citation index={10} />

Look at where people cross, then give them a safe way there. Fences work best beside a good crossing, not in place of one. That order is the Commonway System's own advice. Where a trail shares the corridor, [Rail-with-Trail](/patterns/corridors/rail-with-trail-corridor/) gives the distances and barriers.

### Dangerous goods

About 7.5% of the work railroads did in 2017 was moving dangerous goods. Spills are rare, but each does more damage on average than one from a truck or pipeline.<Citation index={10} /> The fire after the derailment in East Palestine, Ohio, in February 2023 showed what one can do to a small town. Railroads have to compare routes for the most dangerous goods every year.<Citation index={11} /> Towns can plan for it: keep schools, hospitals and crowded buildings back from the line, and train with the railroad.

### Yards, sidings and terminals

Terminals, where containers move between trains and trucks, belong in industrial areas beside a main truck route. Trucks shouldn't pass homes or schools to reach them. An [Industrial Collector](/patterns/collectors/industrial-collector/) is the right street for the last stretch.

The reason is the air. California estimated an added cancer risk, over 70 years of exposure, of about 1,200 in a million beside one busy container yard in Long Beach, and about 500 beside two other Southern California yards.<Citation index={20} /> Those were 2008 estimates, and engines have become cleaner since.

Keep old industrial spurs where a business could use them again. A lost rail link is hard to get back.

### Passenger trains on freight lines

Most places outside the Northeast will share track for a long time. Amtrak trains come first by law.<Citation index={12} /> In practice they wait, partly because some freight trains are longer than the sidings.<Citation index={13} /> The Dutch answer is a line for freight, which frees the others for passengers.<Citation index={15} />

### Electric trains

About half of the world's rail freight moves by electricity, while US freight railroads run on diesel.<Citation index={17} /> The International Energy Agency expects North America to stay with diesel, because long lines with few trains don't pay for wires.<Citation index={17} /> Busy lines are different, and yards near homes gain the most from cleaner engines.<Citation index={16} />

Rail cars can also cross water on barges, as they do in New York Harbor. [Ferry Route](/patterns/transit/ferry-route/) covers that.

## Related patterns

<div class="cw-links">

- [Railroad Grade Crossing](/patterns/intersections/railroad-grade-crossing/) <IdPill id="INT-RGC-15" /> (where streets and tracks meet)
- [Rail-with-Trail Corridor](/patterns/corridors/rail-with-trail-corridor/) <IdPill id="CDR-RWT-04" /> (a path beside a working line)
- [Intercity and High-Speed Rail](/patterns/transit/intercity-high-speed-rail/) <IdPill id="TRN-IHR-02" /> (passenger trains, often on the same track)
- [Ferry Route](/patterns/transit/ferry-route/) <IdPill id="TRN-FER-04" /> (includes rail cars carried on barges)
- [Industrial Collector](/patterns/collectors/industrial-collector/) <IdPill id="COL-IND-03" /> (the street that reaches a terminal)
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (a way across that a train can't block)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Federation of Canadian Municipalities and Railway Association of Canada, *Guidelines for New Development in Proximity to Railway Operations* (2013).](https://www.toronto.ca/wp-content/uploads/2017/08/8fcc-Fed-of-Cdn-Municipalities-Guidelines.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Dutch government, explanation of the national network for dangerous goods, Basisnet (in Dutch).](https://iplo.nl/thema/externe-veiligheid/basisnet/uitleg-basisnet/)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Dutch government, rules for attention areas within Basisnet (in Dutch).](https://iplo.nl/thema/externe-veiligheid/basisnet/regels-aandachtsgebieden-binnen-basisnet/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [California Air Resources Board, *Air Quality and Land Use Handbook* (2005), PDF pages 15 and 29.](https://ww2.arb.ca.gov/sites/default/files/2023-05/Land%20Use%20Handbook_0.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [ProRail, *Network Statement 2027* (December 2025), PDF page 30.](https://www.prorail.nl/siteassets/homepage/samenwerken/vervoerders/documenten/2027-netverklaring/network-statement-2027---initial-issue-d.d.-12-december-2025.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [49 CFR 222.21, When must a locomotive horn be used?](https://www.law.cornell.edu/cfr/text/49/222.21)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [49 CFR 229.129, Locomotive horn.](https://www.law.cornell.edu/cfr/text/49/229.129)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [49 CFR 222.35, Minimum requirements for quiet zones.](https://www.law.cornell.edu/cfr/text/49/222.35)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Norwegian Institute of Public Health, summary of the World Health Organization's 2018 noise guidelines (in Norwegian).](https://www.fhi.no/ml/miljo/stoy/nye-retningslinjer-for-stoy-fra-verdens-helseorganisasjon/) The World Health Organization's own text wasn't read.
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Congressional Research Service, *Freight Rail Safety Issues in the 119th Congress*, R47911 (August 2025).](https://www.everycrsreport.com/files/2025-08-01_R47911_fc1876f79f813902ffcaed338a0f02695570149a.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [49 CFR 172.820, Additional planning requirements for transportation by rail.](https://www.law.cornell.edu/cfr/text/49/172.820)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [49 USC 24308, Use of facilities and providing services to Amtrak.](https://www.law.cornell.edu/uscode/text/49/24308)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [Congressional Research Service, *Intercity Passenger Rail: Federal Policy and Programs*, R47260.](https://www.congress.gov/crs_external_products/R/PDF/R47260/R47260.8.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [European Court of Auditors, *A European high-speed rail network*, Special Report 19/2018, PDF page 30.](https://eca.europa.eu/Lists/ECADocuments/SR18_19/SR_High_Speed_Rail_EN.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [Dutch infrastructure ministry, high-frequency rail program (PHS), progress report 11 (2024, in Dutch), PDF page 33.](https://zoek.officielebekendmakingen.nl/blg-1159597.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [University of Texas at Austin for the Federal Railroad Administration, report on rail electrification options, DOT/FRA/ORD-25/01 (January 2025), PDF pages 14, 15 and 143.](https://www.railwayage.com/wp-content/uploads/2026/10/CB-Framework-Rail-Electrification-Options.pdf) Read in a copy, because the agency's own page would not open.
17. <span id="ref-17"></span><EvidenceChip tier="evidence" /> [International Energy Agency, *The Future of Rail* (2019).](https://iea.blob.core.windows.net/assets/fb7dc9e4-d5ff-4a22-ac07-ef3ca73ac680/The_Future_of_Rail.pdf)
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [CE Delft, *Handbook on the external costs of transport*, for the European Commission (2019), Table 71.](https://cedelft.eu/wp-content/uploads/sites/2/2021/03/CE_Delft_4K83_Handbook_on_the_external_costs_of_transport_Final.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="evidence" /> [Congressional Research Service, report on the federal train horn rule, RL33286 (2013).](https://www.everycrsreport.com/files/20130603_RL33286_053dc723446e2145ebdc263837a1303e8fe074f1.html) It reports the 1995 federal study, which wasn't read directly.
20. <span id="ref-20"></span><EvidenceChip tier="evidence" /> [California Air Resources Board, news release on health risks near rail yards (March 11, 2008).](https://ww2.arb.ca.gov/news/health-risks-rail-yards-revealed-arb-report)
