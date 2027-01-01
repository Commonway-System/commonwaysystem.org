---
title: Metro Line
description: "Frequent electric trains on tracks that no street, path or other kind of train crosses, for busy city routes that need more room than buses or trams can give."
patternId: TRN-MET-01
status: recommended
date: 2027-01-01
image: /patterns/trn-met-01-metro-line.png
llms: "Frequent electric trains on tracks that no street, path or other kind of train crosses, for busy city routes that need more room than buses or trams can give. The Commonway System asks for a train at least every 6 minutes through the day, and every 10 early and late, on every branch."
---

<script>
  import viewerData from '$lib/data/street-configs/trn-met-01'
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
      label: 'Time between trains',
      cells: [
        { summary: '6 minutes by day, 10 early and late, on every branch.', content: ['At least every 6 minutes through the day and every 10 minutes early and late, on every branch. Busy lines run more often. This is the Commonway System\'s own target.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched. Federal transit guidance could not be opened.' }] },
        { summary: 'Washington, DC: 12 minutes at most on each line, 6 in the core.', content: ['Washington, DC\'s minimum: every 12 minutes on each line and every 6 in the core until 9:30 p.m., then 15 and 10.', { cite: 2 }] },
        { summary: 'Vancouver: 2 to 6 minutes on main sections by day.', content: ['Vancouver\'s main sections run every 2 to 4 minutes at peak and 3 to 6 at midday. Single branches run every 6 to 12 by day.', { cite: 3 }] },
        { summary: 'Amsterdam: 8 trains an hour by day, 6 early and late.', content: ['Amsterdam region: at least 8 trains an hour on each line from about 7 a.m. to 8 p.m. on weekdays, and 6 an hour the rest of the day.', { cite: 4 }] },
      ],
    },
    {
      label: 'Hours',
      cells: [
        { summary: 'Early morning to after midnight, every day.', content: ['Early morning to after midnight, every day, with a night bus on the same route when trains stop. This is the Commonway System\'s own advice.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Washington, DC: 5 or 6 a.m. to midnight or 2 a.m.', content: ['Washington, DC opens at 5 a.m. on weekdays and 6 on weekends. It closes at midnight, or 2 a.m. after Friday and Saturday service.', { cite: 2 }] },
        { summary: 'Vancouver: about 5 a.m. to 1 a.m. on weekdays.', content: ['Vancouver: first weekday trains at about 5 a.m. and last ones around 1 a.m.', { cite: 3 }] },
        { summary: 'Amsterdam: about 5:30 a.m. to 12:30 a.m. on workdays.', content: ['Amsterdam region: about 5:30 a.m. to 12:30 a.m. on workdays, starting at 6 on Saturday and 7 on Sunday.', { cite: 4 }] },
      ],
    },
    {
      label: 'Station spacing',
      cells: [
        { summary: 'No number. The transit agency decides.', content: ['No number. The transit agency decides, weighing a shorter walk against a faster ride.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Washington, DC: 1.1 miles on average.', content: ['Washington, DC averaged 1.7 km (1.1 miles) on its first 97 km. Baltimore averaged 1.4 km (0.9 miles).', { cite: 5 }] },
        { summary: 'Paris and Copenhagen: about 0.6 miles.', content: ['First phase of Paris Line 14, and Copenhagen: 1.0 km (0.6 miles). London\'s Victoria line: 1.3 km (0.8 miles).', { cite: 5 }] },
        { summary: 'Amsterdam\'s newest line: about 0.9 miles.', content: ['Amsterdam\'s north-south line has eight stations in 9.8 km, which works out to about 1.4 km (0.9 miles) between them.', { cite: 6 }] },
      ],
    },
    {
      label: 'Crossing streets',
      cells: [
        { summary: 'Never at street level.', content: ['Never at street level. Where tracks run on the ground, a walking and biking link passes under or over them about every 330 ft where possible.'] },
        { summary: 'No other traffic on the tracks.', content: ['The federal definition of heavy rail is a right of way that no other vehicles or people on foot may use.', { cite: 1 }] },
        { summary: 'Nearly always separated. Chicago has a few crossings.', content: ['US metros are nearly always separated. Chicago is an exception: a 2016 study looked at seven street-level crossings on three of its lines.', { cite: 17 }] },
        { summary: 'Not specified.', content: ['Not specified in the sources read.'] },
        { summary: 'Not specified.', content: ['Not specified in the Amsterdam region\'s requirements.', { cite: 4 }] },
      ],
    },
    {
      label: 'Changing trains',
      cells: [
        { summary: 'Across one platform where lines meet.', content: ['Across the same platform where two lines meet. Where that won\'t fit, one short, step-free walk.'] },
        { summary: 'Step-free, by federal law.', content: ['New stations must be usable by disabled people, which includes changing trains.', { cite: 7 }] },
        { summary: 'Seattle: stacked platforms only for this.', content: ['Seattle\'s light rail guide avoids stacking one platform above another, but allows it where it lets people change trains across a platform.', { cite: 8 }] },
        { summary: 'London: level changes cost riders more.', content: ['In London, riders mind a change across a platform 20 to 25% less than one with stairs or escalators.', { cite: 9 }] },
        { summary: 'Amsterdam: across the platform, or within 3 minutes.', content: ['For two key trips in Amsterdam without a direct train, the change is across a platform if trains run fewer than 8 times an hour. Otherwise it takes 3 minutes at most.', { cite: 4 }] },
      ],
    },
    {
      label: 'Homes and jobs nearby',
      cells: [
        { summary: 'Plan for it. No number to pass.', content: ['Plan homes and jobs around every station. The figures beside this are guides, not a test a town must pass.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched. Federal transit guidance could not be opened.' }] },
        { summary: 'US study: about 45 residents per gross acre.', content: ['Not an agency rule. A UC Berkeley study of US projects found about 45 residents per gross acre near heavy rail stations put a project in the most cost-effective quarter.', { cite: 10 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Amsterdam: twice as much floor space as land.', content: ['Amsterdam region: a new metro station is considered only where buildings within 1 km will have at least twice as much floor space as there is land.', { cite: 4 }] },
      ],
    },
  ]
</script>

Frequent electric trains on tracks that no street, path or other kind of train crosses, for busy city routes that need more room than buses or trams can give. It is also called a subway, heavy rail or rapid transit.<Citation index={1} />

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="transit" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Compact and Suburban are edge cases, where a line reaches a center or a busy station outside the city. Rural and Undeveloped are unlikely pairings.

</div>

## Layered guidance across sources

Metro lines have few national rules in the US, so most of these figures come from single transit agencies, each one named.

<GuidanceTable columns={guidanceColumns} rows={guidanceRows} caption="Metro line guidance from the Commonway System, federal and state rules, US agencies, practice abroad and Dutch practice" />

## Design notes

### What makes a really good metro line

- **Trains come so often that nobody needs a schedule.** This matters most, all day long.
- **It goes where many people already are,** and connects them directly.
- **Nothing gets in its way.** Every train has the tracks to itself.
- **It has few branches,** so every station gets frequent trains.
- **Changing trains is easy:** a few steps across a platform.
- **It runs early and late,** and it runs as promised.
- **It was built for a fair price,** so the city can afford the next line.

This list is the Commonway System's own summary of the sources on this page. [What Makes Good Transit](/guide/what-makes-good-transit/) covers what every kind of transit needs.

### When a metro is the right tool

A metro carries far more people than anything in the street. Washington, DC designs for up to 26 trains an hour on any one section, and aims for no more than 100 people in each car at rush hour.<Citation index={2} /> With eight-car trains, that is about 20,800 people an hour each way.

It is also slow and costly to build. Look first at [Arterial Transit](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" />: buses or trams in their own lanes. Choose a metro where those would be full, or where there is no street wide and direct enough to carry them. This order is the Commonway System's own.

A metro needs many homes and jobs close to its stations. A UC Berkeley study put the figure at about 45 residents per gross acre, against 30 for light rail, for a project to rank in the most cost-effective quarter.<Citation index={10} /> [Transit Alignment Corridor](/patterns/corridors/transit-alignment-corridor/) <IdPill id="CDR-TAC-06" /> has more on density. For long trips between a city and its outlying towns, [Freeway-scale Transit](/patterns/freeways/freeway-transit/) <IdPill id="FRE-FTR-04" /> covers commuter rail.

### How often trains run

With a train every 5 minutes, the average wait is about two and a half minutes. With one every 15, it is more than seven.

Studies differ on when riders stop checking a timetable. Two studies of bus riders in Austin, Texas put the line at 10 or 11 minutes, and one in Zurich at 5. In Copenhagen, where the metro publishes only how often trains come, riders arrived at close to random times.<Citation index={11} /> The 6-minute target sits at the careful end of that range.

### Branches

Trains on a shared section are divided among its branches. Vancouver's Canada Line shows this plainly: at peak there is a train every 3 minutes on the shared section, but only every 6 on each of its two branches.<Citation index={3} /> In Washington, DC the most any section can carry is 26 trains an hour.<Citation index={2} /> Three lines sharing one section equally would get fewer than nine each.

So keep branches few, and add one only if each side still gets a train every 6 minutes. Where it won't, two separate lines that meet at a good transfer serve people better. That is the Commonway System's own advice. It has a cost, since some riders then have to change trains.

### How far apart stations are

Close stations mean a shorter walk. Each extra stop also slows everyone already on board and costs more to run.<Citation index={12} /> Stations are also where much of the building money goes.<Citation index={15} /> Several [station entrances](/patterns/facilities/metro-station/) <IdPill id="FAC-MST-11" /> can shorten walks without adding a stop.

### Changing trains

London riders treat the average change as badly as 5 extra minutes on an uncrowded train. Crossing a platform to change is 20 to 25% less unpleasant than a change with stairs or escalators.<Citation index={9} /> Plan the platforms this way from the start.

### Trains without drivers

New lines are built to run without a driver. This is the Commonway System's own position, and it rests mostly on one study of 23 lines. That study estimated 30 to 70% fewer staff, found that such lines can run up to 42 trains an hour, and had limited data suggesting they are more reliable. They cost more to build.<Citation index={13} /> Put the savings into more trains and into staff in stations, where riders can find them.

### Under, over or on the ground

| Where the tracks run | Cost against ground level |
| --- | --- |
| On the ground or in an open trench | Cheapest on the ground. No figure for a trench was found |
| Raised on a viaduct | 2 to 2.5 times<Citation index={5} /> |
| In a tunnel | 4 to 6 times<Citation index={5} /> |

The figures are from a 2000 report read through a later study. In order, the Commonway System looks for:

1. **An existing rail corridor,** on the ground or in a trench, with frequent links across it.
2. **A viaduct,** along a wide street or rail corridor with room for light beneath it.
3. **A tunnel,** where streets are narrow and buildings are close. Keep it shallow where the ground allows.

The middle of a freeway is discouraged. The reasons are on [Freeway-scale Transit](/patterns/freeways/freeway-transit/) <IdPill id="FRE-FTR-04" />.

### Noise

The track's structure matters most. A federal study of eight US systems found the loudest levels for neighbors beside raised tracks, with steel structures typically louder than concrete. Inside trains and stations, tunnels were loudest. Jointed rails, curves and worn wheels added more.<Citation index={14} /> The study is from 1979. Its findings point to concrete structures, welded rails, smooth wheels and sound-absorbing stations.

### Why US lines cost so much

New York University researchers compared more than 900 projects in 59 countries. The US was the sixth most expensive, even though only 37% of its track was in tunnels, while the five costlier countries built mostly tunnels.<Citation index={15} /> The first phase of New York's Second Avenue Subway cost 8 to 12 times as much as a typical lower-cost project. The researchers name three main causes: stations dug far larger than needed, more labor than elsewhere, and how the work is bought and managed.<Citation index={15} />

Their remedies are practical: smaller, standard stations, and public staff with the skill to manage the work.<Citation index={15} /> [Metro Station](/patterns/facilities/metro-station/) <IdPill id="FAC-MST-11" /> has more on size.

### Monorails and people movers

A monorail is a train on a single beam, nearly always raised. It can do a metro's job. São Paulo's could carry about 8,000 people an hour each way when Maryland's transportation department reviewed it, against 21,000 for Washington, DC's Red Line.<Citation index={16} /> It climbs steeper hills, up to about 6% in practice. Its drawback is that it can't share tracks with an existing metro, and some designs belong to a single maker, as in Las Vegas.<Citation index={16} />

A people mover is a small driverless train for a short trip, such as between airport terminals. [Airport Access](/patterns/facilities/airport-access/) <IdPill id="FAC-APA-21" /> covers that use.

## Related patterns

<div class="cw-links">

- [Metro Station](/patterns/facilities/metro-station/) <IdPill id="FAC-MST-11" /> (entrances, platforms and elevators)
- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (the first thing to consider)
- [Freeway-scale Transit (Commuter / Heavy Rail)](/patterns/freeways/freeway-transit/) <IdPill id="FRE-FTR-04" /> (commuter rail, and stations in a freeway)
- [Transit Alignment Corridor](/patterns/corridors/transit-alignment-corridor/) <IdPill id="CDR-TAC-06" /> (homes and jobs along a line)
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (links across the tracks)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FTA, National Transit Database Glossary, "Heavy Rail."](https://www.transit.dot.gov/ntd/national-transit-database-ntd-glossary) The page could not be reopened on January 1, 2027. An archived 2004 copy of the agency's glossary gives the same definition.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Washington Metropolitan Area Transit Authority, *Metro Rail Service Standards* (2026), PDF pages 4 to 6 and 9.](https://www.wmata.com/content/dam/wmata-com/migrated-assets/initiatives/plans/upload/metrorail-service-standards.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [TransLink, SkyTrain schedules, Vancouver (read January 1, 2027).](https://www.translink.ca/schedules-and-maps/skytrain)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Vervoerregio Amsterdam, *Samenvatting Kaders voor het metrosysteem Amsterdam*, requirements 1.1 to 1.4, 3.2 and 10.9. In Dutch.](https://vervoerregio.bestuurlijkeinformatie.nl/Document/View/08777878-95a4-4951-9450-6362764cb5f7)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [B. Flyvbjerg, N. Bruzelius and B. van Wee, "Comparison of Capital Costs per Route-Kilometre in Urban Rail," *European Journal of Transport and Infrastructure Research* (2008), Tables 1, 2 and 6.](https://arxiv.org/pdf/1303.6569) The cost ratios come from Halcrow Fox (2000), which was not read.
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> ["Amsterdam's north-south metro line opens," *Railway Gazette International* (July 2018).](https://www.railwaygazette.com/urban/2018/07/23/amsterdams-north-south-metro-line-opens/) The average was worked out from its length and station count.
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [49 CFR Part 37, Section 37.41, construction of transportation facilities by public entities (2024 edition).](https://www.govinfo.gov/content/pkg/CFR-2024-title49-vol1/xml/CFR-2024-title49-vol1-part37.xml)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Sound Transit, *Station Experience Design Guidelines* (February 2025), page 41.](https://www.soundtransit.org/sites/default/files/documents/Sound-Transit-Station-Experience-Design-Guidelines-02132025.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [M. Yap, H. Wong and O. Cats, "Passenger valuation of interchanges in urban public transport," *Journal of Public Transportation* (2024).](https://doi.org/10.1016/j.jpubtr.2024.100089) Only the abstract was read.
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Guerra, E., and Cervero, R., *Urban Densities and Transit: A Multi-Dimensional Perspective* (UC Berkeley Institute of Transportation Studies, 2011).](https://its.berkeley.edu/publications/urban-densities-and-transit-multi-dimensional-perspective) Only the abstract was read.
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [J. Ingvardson and others, "Passenger arrival and waiting time distributions dependent on train service frequency and station characteristics," *Transportation Research Part C* (2018), manuscript pages 8 and 16.](https://backend.orbit.dtu.dk/ws/files/149170756/TRC_Review3_Manuscript.pdf) The Austin and Zurich studies it describes were not read.
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [MIT OpenCourseWare, 1.258J Public Transportation Systems (Spring 2017), Lecture 11, "Stop/Station Spacing Model."](https://ocw.mit.edu/courses/1-258j-public-transportation-systems-spring-2017/0f318ed94f7099b98e3ee29630ec11f9_MIT1_258JS17_lec11.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> ["Impacts of Unattended Train Operations on Productivity and Efficiency in Metropolitan Railways," *Transportation Research Record* 2534 (2015).](https://doi.org/10.3141/2534-10) Only the abstract was read.
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [US Department of Transportation, *National Assessment of Urban Rail Noise*, UMTA-79-10 (1979), PDF page 15.](https://ntlrepository.blob.core.windows.net/lib/48000/48600/48637/DOT-TSC-UMTA-79-10.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [E. Goldwyn and others, *Transit Costs Project: Understanding Transit Infrastructure Costs in American Cities* (NYU Marron Institute, 2023), PDF pages 11 to 13 and 34 to 37.](https://transitcosts.com/wp-content/uploads/TCP_Final_Report.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [Maryland Department of Transportation, *Monorail Global Scan* (May 2020), PDF pages 4, 5 and 11.](https://www.mdot.maryland.gov/OPCP/Monorail_Global_Scan_May_2020.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="evidence" /> [Urban Transportation Center, University of Illinois Chicago, "Analysis of Pedestrians and Cyclists Actions at CTA Rapid Transit Grade Crossings" (August 2016).](https://utc.uic.edu/news-stories/analysis-of-pedestrians-and-cyclists-actions-at-cta-rapid-transit-grade-crossings-signals-need-for-safety-improvements) A summary of the study, covering crossings on the Yellow, Pink and Brown lines.
