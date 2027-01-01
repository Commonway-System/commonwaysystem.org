---
title: Intercity and High-Speed Rail
description: "Trains between cities and towns, fast enough and often enough to replace many car trips and short flights."
patternId: TRN-IHR-02
status: recommended
llms: "Trains between cities and towns, fast enough and often enough to replace many car trips and short flights. The Commonway System writes the timetable first and then builds what it needs, checks an upgraded line before a new one, stops in walkable centers, and allows no new street-level crossings."
date: 2027-01-01
image: /patterns/trn-ihr-02-intercity-high-speed-rail.png
---

<script>
  import viewerData from '$lib/data/street-configs/trn-ihr-02'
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
      label: 'Trip length',
      cells: [
        { summary: 'About 125 to 310 miles first, longer where trains are fast.', content: ['Look first at pairs of cities about 125 to 310 miles apart. Longer trips can work where trains are fast and full. This starting point is the Commonway System\'s own, from the European audit.', { cite: 2 }] },
        { summary: 'No best length given; 750 miles decides who pays.', content: ['The law doesn\'t name a best trip length. Routes of up to 750 miles are the ones states help pay for.', { cite: 3 }, { cite: 4 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'European Union: about 125 to 310 miles.', content: ['European auditors: high-speed trains generally compete best at 200 to 500 km (about 125 to 310 miles), on trips of up to 4 hours.', { cite: 2 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
      ],
    },
    {
      label: 'Timetable',
      cells: [
        { summary: 'Same minutes past every hour, at least hourly on main routes.', content: ['Write the timetable first: the same minutes past every hour, at least hourly on main routes, with trains and buses meeting at hubs. Then build what that timetable needs. The hourly floor is the Commonway System\'s own.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Not researched.', content: [{ note: 'No US agency timetable standard was read.' }] },
        { summary: 'Switzerland and Germany: a repeating national timetable.', content: ['Switzerland: trains arrive and leave hubs together, and building follows the timetable.', { cite: 5 }, ' Germany plans trains every half hour on its main long-distance routes.', { cite: 6 }] },
        { summary: 'Up to 6 intercity trains an hour each way on the busiest lines.', content: ['The national program plans 6 intercity trains an hour each way on its busiest lines, such as Amsterdam to Eindhoven.', { cite: 7 }] },
      ],
    },
    {
      label: 'Speed of the line',
      cells: [
        { summary: 'As fast as the timetable needs.', content: ['As fast as the timetable needs, and no faster. Upgrading a line is checked before a new one is chosen. This is the Commonway System\'s own order.'] },
        { summary: 'Limits by track class: 80, 90, 110, 125, 160 and 220 mph.', content: ['Passenger trains: 80 mph on Class 4 track, 90 on Class 5, 110 on Class 6, 125 on Class 7, 160 on Class 8 and 220 on Class 9. Going above 125 needs federal approval.', { cite: 8 }, { cite: 9 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'European Union: about 125 to 155 mph, or 155 to 220.', content: ['European track rules group fast lines as 200 to 250 km/h (about 125 to 155 mph) and 250 to 350 km/h (about 155 to 220 mph).', { cite: 10 }] },
        { summary: 'Up to about 100 mph past a platform.', content: ['Trains may pass a platform at up to 160 km/h (about 100 mph).', { cite: 11 }, ' Line speeds weren\'t researched.'] },
      ],
    },
    {
      label: 'Street crossings',
      cells: [
        { summary: 'No new ones. None left above 110 mph.', content: ['No new street-level crossing on any passenger line, and none left where trains run faster than 110 mph. Both are the Commonway System\'s own, and stricter than federal law. See ', { href: '/patterns/intersections/railroad-grade-crossing/', label: 'Railroad Grade Crossing' }, '.'] },
        { summary: 'None above 125 mph; an approved barrier system from 111 to 125.', content: ['None on Class 8 and 9 track, which covers speeds above 125 mph. On Class 7 track, 111 to 125 mph, each crossing needs a working warning and barrier system approved by the Federal Railroad Administration.', { cite: 12 }, { cite: 9 }] },
        { summary: 'Los Angeles area: no new walking crossings at platforms.', content: ['Metrolink doesn\'t allow new pedestrian track crossings in the platform area.', { cite: 13 }] },
        { summary: 'Not researched.', content: [{ note: 'No European rule on this was confirmed.' }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
      ],
    },
    {
      label: 'Sharing track with freight',
      cells: [
        { summary: 'Passenger trains go first, and get passing tracks.', content: ['Passenger trains go first, as the law already says for Amtrak. Sidings have to be longer than the freight trains that use them. Busy passenger lines get their own tracks. This is the Commonway System\'s own advice.'] },
        { summary: 'Amtrak trains go before freight.', content: ['Trains run by or for Amtrak have preference over freight trains, except in an emergency or where the Surface Transportation Board orders otherwise.', { cite: 14 }] },
        { summary: 'Only 10 of 43 Amtrak routes met the on-time standard.', content: ['In the last quarter of fiscal 2024, 10 of 43 Amtrak routes met the federal standard of 80% of riders arriving on time.', { cite: 15 }] },
        { summary: 'European Union: mixed high-speed lines cost more.', content: ['European auditors: a line built for both fast passenger trains and freight costs more to build.', { cite: 2 }] },
        { summary: 'Freight moved to its own line.', content: ['As much freight as possible is sent over a freight line, the Betuweroute, which frees room for passenger trains elsewhere.', { cite: 7 }] },
      ],
    },
    {
      label: 'Where stations go',
      cells: [
        { summary: 'In the walkable center.', content: ['In the walkable center of each city, not at its edge. See ', { href: '/patterns/facilities/intercity-train-station/', label: 'Intercity Train Station' }, '.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'France: stations outside town did little for their area.', content: ['Stations built outside town, such as Haute-Picardie and Lorraine in France, have had little local effect. Ones that are a hub for local transit, as in Lyon and Lille, did better.', { cite: 16 }] },
        { summary: 'The high-speed line skipped The Hague and Breda.', content: ['The high-speed line south from Amsterdam was built without stops in The Hague and Breda. A train from Breda began using it in 2011.', { cite: 16 }] },
      ],
    },
    {
      label: 'Who plans and builds',
      cells: [
        { summary: 'A public agency with its own expert staff and steady money.', content: ['A public agency with its own expert staff, steady funding for many years and one set of technical standards, as the New York University study advises.', { cite: 1 }] },
        { summary: 'States share the cost of routes up to 750 miles.', content: ['States and Amtrak share the cost of routes up to 750 miles by an agreed method.', { cite: 4 }, ' A federal program builds a list of corridor projects.', { cite: 17 }] },
        { summary: 'California had far more consultants than staff.', content: ['In 2018, 22 years after the California project\'s agency was created, it had about 190 staff and 485 consultants. It has since reversed the balance.', { cite: 1 }] },
        { summary: 'European Union: no overall plan, and late projects.', content: ['European auditors: countries planned their lines separately, half of the lines studied were more than ten years late, and costs ran 78% over at the level of whole lines.', { cite: 2 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
      ],
    },
  ]
</script>

Trains between cities and towns, fast enough and often enough to replace many car trips and short flights. High-speed rail is the fastest kind, often counted from about 155 mph.<Citation index={1} />

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="transit" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

The stops belong in walkable centers, and the line itself crosses every kind of place. Rural towns on the line are an edge case: a stop works there when the train comes often enough to be useful. These tags are the Commonway System's own judgment.

</div>

## Layered guidance across sources

The federal rules cover track, speed and who pays. They say little about what makes a good service, so the examples for that come from Europe.

<GuidanceTable columns={guidanceColumns} rows={guidanceRows} caption="Intercity and high-speed rail guidance from the Commonway System, federal and state rules, US agencies, practice abroad and Dutch practice" />

## Design notes

### Where trains win

- **Under about 125 miles:** driving usually wins.<Citation index={2} />
- **About 125 to 310 miles:** fast trains do best, on trips of up to 4 hours.<Citation index={2} />
- **Longer:** flying usually wins. Very fast lines are the exception. Japan's still compete beyond 560 miles.<Citation index={2} />

City center to city center is the fair comparison, because airports are outside town. A European Commission study looked at 297 routes under 310 miles that had both a train and a direct flight. The train was faster on 68 of them. An average speed of about 109 mph was enough to beat flying all the way up to 310 miles, and shorter waits between trains helped too.<Citation index={18} />

Good service does change how people travel. Between Madrid and Barcelona, 85 of every 100 air and rail travelers flew in 2008. By 2016, 38 did.<Citation index={2} />

### Write the timetable first

Switzerland decided what service it wanted before it decided what to build. Trains leave at the same minutes past each hour. At the main hubs they arrive together, wait a few minutes and leave together, so changing trains is quick.<Citation index={5} /> The aim was to run as quickly as necessary, not as fast as possible. Of four new lines first planned, one was built and three were dropped.<Citation index={19} />

An independent review covered 1996 to 2005, when the first stage was built:<Citation index={20} />

- Long-distance travel by train grew 27.5%. A little under half of that came from the better service. The rest came from things like population and income.
- Trains ran about 20% more often, and trips were about 7% shorter.
- It cost about 5.9 billion Swiss francs, against 7.4 billion planned. The original plan had been cut back first, after its cost nearly tripled.<Citation index={19} />
- Of the travel the better service added, only about a third came from driving. The review calls this a rough estimate.

The method has limits. Crowds arrive at the hubs all at once, which takes big stations.<Citation index={5} /> A US researcher proposed the same order, timetable first, in 1999.<Citation index={21} />

The Commonway System recommends this approach: the same minutes past every hour, at least hourly on main routes, with local buses timed to meet the trains.

### New line, or a better old one

Check the old line first. For Venice to Trieste in Italy, a new 186 mph line was priced at 7.5 billion euros for a 55-minute trip. Upgrading the old line to 124 mph was priced at 1.8 billion for 65 minutes.<Citation index={2} />

A new line makes sense where the old one is full, or where the time saved is large and many people will ride. European auditors used 9 million riders a year as the mark of a successful line. On average, trains ran at about 45% of the speed their lines were designed for.<Citation index={2} />

### Speed and what it takes

| Top speed | Federal track class | Street-level crossings |
| --- | --- | --- |
| 80 mph | Class 4<Citation index={8} /> | Allowed |
| 90 mph | Class 5<Citation index={8} /> | Allowed |
| 110 mph | Class 6<Citation index={9} /> | Allowed |
| 125 mph | Class 7<Citation index={9} /> | Only with an approved warning and barrier system<Citation index={12} /> |
| 160 mph | Class 8<Citation index={9} /> | None<Citation index={12} /> |
| 220 mph | Class 9<Citation index={9} /> | None<Citation index={12} /> |

The Commonway System is stricter: no new street-level crossings on any passenger line, and none left where trains run faster than 110 mph. People walking and biking get a way under or over the tracks, [underpass first](/patterns/intersections/grade-separated-walk-bike-crossing/).

All the world's high-speed lines are electric.<Citation index={22} /> The Commonway System recommends overhead wires on any busy passenger line.

### Sharing track with freight

Outside the Northeast, many Amtrak routes run on tracks that freight railroads own.<Citation index={15} /> The law puts Amtrak trains first,<Citation index={14} /> but only the Attorney General can sue to enforce it. That had happened once, in 1979, before a second suit in July 2024. A federal board can also investigate late trains and award damages, but had imposed none by the end of 2024. Some freight trains are now too long to pull aside without new track.<Citation index={15} />

Longer sidings, second tracks and a shared timetable fix more than the law alone can. [Freight Railroad](/patterns/transit/freight-railroad/) covers the other side of this.

### Costs, and the case against

- **Cost:** European lines averaged 25 million euros per kilometer, about 40 million per mile, before tunnels. On 4 of 10 lines studied, each minute saved cost more than 100 million euros.<Citation index={2} />
- **Riders:** 9 of 14 lines studied didn't have enough people living nearby to succeed.<Citation index={2} /> A review by two economists found that decisions to build haven't always rested on sound analysis.<Citation index={23} />
- **Climate:** building a line causes emissions. The International Energy Agency's model pays them back in about 3 years on a strong route and 9 on a middling one. On a weak route with many tunnels and bridges, there is almost no gain in 50 years.<Citation index={22} />
- **Running costs:** Amtrak's revenue covered 67% of its expenses in fiscal 2024.<Citation index={15} />

Trains between cities are worth building. Not every line is.

### Keeping costs down

A New York University study of high-speed projects has five main recommendations: a long-term national commitment with money behind it, shared technical standards, training for the people who do the work, expert staff inside the agency who manage the consultants, and planning that is separate from environmental review.<Citation index={1} />

### Who plans and pays in the US

States share the cost of Amtrak routes of up to 750 miles.<Citation index={4} /> Those routes carried 44% of Amtrak trips in fiscal 2024, and the Northeast Corridor carried 43%.<Citation index={15} /> The federal Corridor Identification and Development Program helps states turn an idea into a list of projects ready to fund.<Citation index={17} /> It picked 69 corridors in December 2023.<Citation index={15} />

## Related patterns

<div class="cw-links">

- [Intercity Train Station](/patterns/facilities/intercity-train-station/) <IdPill id="FAC-ITS-12" /> (where these trains stop)
- [Freight Railroad](/patterns/transit/freight-railroad/) <IdPill id="TRN-FRR-03" /> (the track most US passenger trains share)
- [Metro Line](/patterns/transit/metro-line/) <IdPill id="TRN-MET-01" /> (trains within one city)
- [Freeway-scale Transit](/patterns/freeways/freeway-transit/) <IdPill id="FRE-FTR-04" /> (rail on a freeway's route)
- [Railroad Grade Crossing](/patterns/intersections/railroad-grade-crossing/) <IdPill id="INT-RGC-15" /> (crossings on slower lines)
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (the way under or over the tracks)
- [Transit Alignment Corridor](/patterns/corridors/transit-alignment-corridor/) <IdPill id="CDR-TAC-06" /> (transit running in the street)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Goldwyn, Levy, Ensari and Chitti, *How to Improve Domestic High-Speed Rail Project Delivery*, New York University (July 2024).](https://transitcosts.com/wp-content/uploads/HSR_Final_Report.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [European Court of Auditors, *A European high-speed rail network: not a reality but an ineffective patchwork*, Special Report 19/2018.](https://eca.europa.eu/Lists/ECADocuments/SR18_19/SR_High_Speed_Rail_EN.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [49 USC 24102, Definitions.](https://www.law.cornell.edu/uscode/text/49/24102)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [49 USC 24712, State-supported routes operated by Amtrak.](https://www.law.cornell.edu/uscode/text/49/24712)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Hettinger and others, *Quantifying Future Mobility: Scenario-Based Analysis with Agent-Based Modeling*, Swiss Transport Research Conference (2025), PDF pages 3 and 4.](https://strc.ch/2025/Hettinger_EtAl.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Deutschlandtakt, official program website (in German).](https://www.deutschlandtakt.de/)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Dutch infrastructure ministry, high-frequency rail program (PHS), progress report 11 (2024, in Dutch), PDF pages 6 and 33.](https://zoek.officielebekendmakingen.nl/blg-1159597.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [49 CFR 213.9, Classes of track: operating speed limits.](https://www.law.cornell.edu/cfr/text/49/213.9)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [49 CFR 213.307, Classes of track: operating speed limits.](https://www.law.cornell.edu/cfr/text/49/213.307)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [European Union, technical specification for railway infrastructure, Regulation 1299/2014 as amended, Table 2.](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02014R1299-20230928)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [ProRail, *Network Statement 2027* (December 2025), PDF page 78.](https://www.prorail.nl/siteassets/homepage/samenwerken/vervoerders/documenten/2027-netverklaring/network-statement-2027---initial-issue-d.d.-12-december-2025.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [49 CFR 213.347, Automotive or railroad crossings at grade.](https://www.law.cornell.edu/cfr/text/49/213.347)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Southern California Regional Rail Authority (Metrolink), *Design Criteria Manual* (March 2024).](https://metrolinktrains.com/globalassets/about/engineering/scrra_design_criteria_manual.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="legal" /> [49 USC 24308, Use of facilities and providing services to Amtrak.](https://www.law.cornell.edu/uscode/text/49/24308)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [Congressional Research Service, *Intercity Passenger Rail: Federal Policy and Programs*, R47260.](https://www.congress.gov/crs_external_products/R/PDF/R47260/R47260.8.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [Vickerman, *High-speed rail and regional development: intermediate stations in border regions*, University of Kent, author's version.](https://kar.kent.ac.uk/50469/1/RWV-paper_for%20JTRG_rev0614.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [49 USC 25101, Corridor Identification and Development Program.](https://www.law.cornell.edu/uscode/text/49/25101)
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [Brons, Dijkstra and Poelman, *How fast are rail trips between EU cities and is rail faster than air?*, European Commission (2023).](https://ec.europa.eu/regional_policy/sources/work/2023-rail-vs-air_en.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [Hürlimann, *The Swiss path to the "Railway of the Future" (1960s to 2000)*, Swiss Transport Research Conference (2005), PDF pages 22 and 23.](https://www.strc.ch/2005/Huerlimann.pdf)
20. <span id="ref-20"></span><EvidenceChip tier="evidence" /> [Keller, Frick and Schäffeler (INFRAS), *Rail 2000, Stage 1*, independent evaluation, English summary (2007).](https://www.infras.ch/media/filer_public/d8/7a/d87aa71c-ea8d-44a8-8e75-5090ff638be5/b7081_summary_e.pdf) Only the four-page summary was read.
21. <span id="ref-21"></span><EvidenceChip tier="evidence" /> [Maxwell, "Intercity Rail Fixed-Interval, Timed-Transfer, Multihub System", *Transportation Research Record* 1691 (1999).](https://www.worldtransitresearch.info/research/1189) Only the abstract was read.
22. <span id="ref-22"></span><EvidenceChip tier="evidence" /> [International Energy Agency, *The Future of Rail* (2019).](https://iea.blob.core.windows.net/assets/fb7dc9e4-d5ff-4a22-ac07-ef3ca73ac680/The_Future_of_Rail.pdf)
23. <span id="ref-23"></span><EvidenceChip tier="evidence" /> [de Rus and Nash, "In what circumstances is investment in HSR worthwhile?" (2007).](https://mpra.ub.uni-muenchen.de/8044) Only the abstract was read.
