---
title: Stroad (Commercial Arterial)
description: A wide, fast road that carries through traffic and is also lined with driveways and businesses, so it does neither job well. An Avoid pattern, shown here to help identify and replace it.
patternId: ART-STD-05
status: avoid
date: 2026-08-29
image: /patterns/art-std-05-stroad-commercial-arterial.png
llms: A wide, fast road that carries through traffic and is also lined with driveways and businesses, so it does neither job well. An Avoid pattern, replaced by a Default Arterial, a Boulevard or a Collector.
---

<script>
  import viewerData from '$lib/data/street-configs/art-std-05'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'

  const guidanceRows = [
    {
      label: 'A road with two jobs',
      cells: [
        { summary: 'Avoid.', content: ['Avoid. A street that carries through traffic doesn\'t also give direct access to the land beside it.'] },
        { summary: 'Accepted on principal arterials.', content: ['FHWA describes principal arterials as roads that carry through trips and can also serve the land beside them directly, driveways included.', { cite: 4 }] },
        { summary: 'No page on this road type.', content: ['Not specified. The pages read don\'t cover it by name.'] },
        { summary: 'City guide: a balance to strike.', content: ['City guide, Minneapolis: its largest streets often must balance local access with regional trips.', { cite: 5 }] },
        { summary: 'A "gray road", to be sorted out.', content: ['A road with features of both a distributor and an access road is called a gray road. One town\'s plan sorts each road into a clear class to fix this.', { cite: 6 }] },
      ],
    },
    {
      label: 'Driveways',
      cells: [
        { summary: 'None on the finished street.', content: ['None on the finished street. More than 20 driveways and side streets a mile, counting both sides, is one sign of a stroad.'] },
        { summary: 'Texas: crash rates nearly triple. Florida still allows many.', content: ['Texas: crash rates are nearly three times as high above 60 access points a mile as below 20.', { cite: 7 }, ' Florida\'s loosest arterial class allows a connection every 125 ft.', { cite: 8 }] },
        { summary: 'Three or more a quarter mile is high conflict.', content: ['Three or more crossing points in a quarter mile counts as high conflict.', { cite: 9 }] },
        { summary: 'City guide: limit new ones, look at removing old ones.', content: ['City guide, Minneapolis: new driveways only where there is no alley or cross street. Designers look at removing unused ones and narrowing the rest.', { cite: 5 }] },
        { summary: 'Ideally none.', content: ['Ideally no property access on a 50 km/h (31 mph) distributor.', { cite: 6 }] },
      ],
    },
    {
      label: 'Speed',
      cells: [
        { summary: 'No speed is right. Lower it now.', content: ['No design speed is given, because none suits this mix. Until the road is rebuilt, lower it.'] },
        { summary: 'Florida: 25 to 50 mph and over in suburbs.', content: ['Florida\'s lane table covers suburban arterials from 25 mph to 50 mph and over.', { cite: 10 }] },
        { summary: '35 mph at most in cities, lower where it is busy.', content: ['35 mph at most for an urban arterial.', { cite: 11 }, ' Its later speed tool gives 20 mph where both activity and conflict are high.', { cite: 9 }] },
        { summary: 'City guide: 30 to 40 mph.', content: ['City guide, Minneapolis: 30 to 40 mph on its largest streets.', { cite: 5 }] },
        { summary: 'Drops to 19 mph where 31 can\'t be made safe.', content: ['A distributor that can\'t be laid out safely for 50 km/h (31 mph) drops to 30 km/h (19 mph).', { cite: 6 }] },
      ],
    },
    {
      label: 'Lanes',
      cells: [
        { summary: 'One each way, two at most.', content: ['One lane each way up to about 20,000 vehicles a day, two each way at most.'] },
        { summary: 'Four lanes to three: 29% fewer crashes.', content: ['FHWA: roads cut from four lanes to three had about 29% fewer crashes, from sites in Iowa, California and Washington together.', { cite: 12 }] },
        { summary: 'No lane count. Islands where three lanes run one way.', content: ['No lane count. Refuge islands are recommended where people cross three lanes in one direction.', { cite: 13 }] },
        { summary: 'City guide: no number.', content: ['City guide, Minneapolis: no lane count for its largest streets.', { cite: 5 }] },
        { summary: 'One each way; more is possible.', content: ['One lane each way in the ideal layout of a 50 km/h (31 mph) distributor, with more possible on longer, wider sections.', { cite: 6 }] },
      ],
    },
    {
      label: 'Middle of the road',
      cells: [
        { summary: 'A raised median, not a center turn lane.', content: ['A raised median. A center turn lane is only a temporary step.'] },
        { summary: 'Texas: about 30% lower crash rate with a raised median.', content: ['Texas: roads with a raised median average about 30% fewer crashes for the traffic they carry than roads with a center turn lane.', { cite: 7 }] },
        { summary: 'Refuge islands 6 ft wide, 8 to 10 preferred.', content: ['Refuge islands at least 6 ft wide, 8 to 10 ft preferred.', { cite: 13 }] },
        { summary: 'City guide: planted medians.', content: ['City guide, Minneapolis: planted medians encouraged on its largest streets.', { cite: 5 }] },
        { summary: 'A strip that can\'t be driven over.', content: ['A strip at least 1.5 m (4.9 ft) wide that can\'t be driven over.', { cite: 6 }] },
      ],
    },
    {
      label: 'Crossings',
      cells: [
        { summary: 'A safe one at every bus stop.', content: ['A safe crossing at every bus stop, first of all. At 40 mph or more it needs a red light, a roundabout or an underpass. Across four or more lanes, never paint alone.'] },
        { summary: 'Hybrid beacons at 40 mph and up.', content: ['FHWA: pedestrian hybrid beacons should be strongly considered for every midblock crossing at 40 mph or more.', { cite: 14 }] },
        { summary: 'Signal or calmed crossing at midblock stops.', content: ['A bus stop between intersections needs a signal or a calmed crossing.', { cite: 15 }] },
        { summary: 'City guide: no fast turn lanes across crossings.', content: ['City guide, Minneapolis: slip lanes, which let drivers turn right without slowing much, are discouraged where people cross.', { cite: 5 }] },
        { summary: 'At junctions and marked crossings.', content: ['People cross at junctions, at marked crossings, or both.', { cite: 6 }] },
      ],
    },
  ]
</script>

A wide, fast road that carries through traffic and is also lined with driveways and businesses, so it does neither job well. Strong Towns, an advocacy group, coined the word "stroad" in 2013 for a street combined with a road.<Citation index={1} /> "Commercial arterial" is the neutral name.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="arterial" />

Occurs most often at: <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" />

Undeveloped and Urban are edge cases. Core is an unlikely pairing.

:::danger
Stroad is an explicit **Avoid** pattern within the Commonway System, not a Typology to design toward. No default modal order is assigned, since the pattern itself is the problem being flagged.
:::

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[55, 45, 40]} stacked>
No single speed is safe for this mix of through traffic and driveways. The signs above show the usual Arterial speeds a stroad fails to earn, not speeds to design toward. Nearly every stroad has enough driveways to call for [5 mph less](/guide/design-speed/#how-arterial-speeds-are-set) as it stands.

</SpeedLimitSection>

<ModalHierarchySection>
No default modal order is assigned, since the pattern itself is the problem being flagged.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

<RelatedMedia id={fm.patternId} />

## Layered guidance across sources

No source read here has design rules for a stroad. This table shows what each one says about the parts that fail, or what it would do instead. The Complete Streets column uses a city guide, labeled as one.

<GuidanceTable rows={guidanceRows} caption="What each source says about the parts of a stroad that fail, or would do instead: the Commonway System, federal and state guidance, NACTO, a Complete Streets city guide, and Dutch practice" />

## Design notes

### How to spot one

A road that meets all four is a stroad. The test is the Commonway System's own guide, not an engineering standard.

1. The speed limit is 35 mph or more.
2. People on foot have three or more lanes to cross.
3. There are more than 20 driveways and side streets a mile, counting both sides.
4. Businesses face the road.

Parked cars along the curb are only sometimes part of it. The typical suburban stroad has parking lots and driveways instead.

Many began as highways through open land. Shops followed the traffic, and each one added a driveway.

### Why it fails

**It is deadly for people walking.** A national study found the 60 stretches of road, each about 0.6 mile long, with the most concentrated pedestrian deaths. All had shops and services alongside, 97% had three or more lanes to cross, and half were posted at 40 mph or more.<Citation index={2} /> More than half had two or fewer traffic signals, and three-quarters were on bus routes. The study doesn't use the word "stroad", and no crash study that does was found.

**Every driveway is a place to crash.** Crash rates climb steadily as driveways and side streets are added, to about three times as high on the most crowded roads.<Citation index={3} />

**The layout matters, not the shops.** In San Antonio, each added big box store went with 8.7% more pedestrian crashes in its neighborhood, while each added shop built at walking scale went with 1.6% fewer.<Citation index={16} /> These are links, not proof of cause.

**The money argument is an argument.** Strong Towns says stroads are very expensive to build and don't pay for themselves.<Citation index={1} /> The consulting firm Urban3 compares a Walmart in Asheville, North Carolina, that paid about $6,500 an acre in property tax with a renovated downtown building that paid $634,000.<Citation index={17} /> That is one hand-picked pair, and it counts taxes, not the cost of the road. No independent study was found.

### Three ways out

| Situation | Change it to |
| --- | --- |
| Real through traffic, and access possible from side streets or behind | [Default Arterial](/patterns/arterials/default/), with a [Frontage / Service Road](/patterns/local-streets/frontage-service-road/) where needed |
| Real through traffic, shops worth facing, and room for side lanes | [Boulevard](/patterns/arterials/boulevard/) |
| Little through traffic, or traffic that can move to another road | [Default Collector](/patterns/collectors/default/) |

A strip of many small lots with separate owners is the hard case. Closing driveways there takes shared access agreements, and often waits for redevelopment.

### Partial fixes: a start, not the goal

Few towns can rebuild a whole corridor soon. These steps can cut crashes sooner, but the road is still a stroad until one of the three changes above is made.

- **Safe crossings at every bus stop** come first. See [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" />.
- **A lower speed,** with changes to the road that make it stick.
- **A raised median** in place of the center turn lane: 47% fewer crashes at 33 Florida sites.<Citation index={18} />
- **Fewer driveways:** going from about 48 a mile to between 26 and 48 is credited with 29% fewer injury crashes.<Citation index={19} />
- **Fewer lanes:** 29% fewer crashes where four lanes became three.<Citation index={12} /> Most stroads have more lanes than that, and no result for them was found. See [Five-plus lane reallocation](/retrofits/corridor/five-plus-lane-reallocation/) <IdPill id="RFT-CDR-02" />.

The figures can't be added together. At 40 to 50 mph, a seven-city study found no clear effect from medians or fewer lanes,<Citation index={20} /> which is one more reason to lower the speed.

### Who loses

Commercial strips serve real needs: cheap space, easy deliveries and parking. When Texas roads got raised medians, many shops and restaurants reported more customers, but gas stations and auto repair shops reported fewer.<Citation index={21} /> Plan with those owners early.

A stroad that crosses a bridge, or passes under a rail viaduct, keeps its problems there. When the structure is reworked, it should take the pattern the street is moving toward, not the stroad's. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (where access can move to side streets or behind)
- [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" /> (where shops face the road and there is room for side lanes)
- [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" /> (where through traffic is low or can move)
- [Frontage / Service Road](/patterns/local-streets/frontage-service-road/) <IdPill id="LOC-FSR-04" /> (where the driveways go)
- [Driveway / Curb Cut](/patterns/intersections/driveway-curb-cut/) <IdPill id="INT-DCC-09" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Strong Towns, "What's a STROAD and Why Does It Matter?" (March 2, 2018).](https://www.strongtowns.org/journal/2018-3-1-whats-a-stroad-and-why-does-it-matter) Cited for the word and for what the group argues, not as evidence.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Schneider, R. J., et al., "United States Fatal Pedestrian Crash Hot Spot Locations and Characteristics," *Journal of Transport and Land Use* 14(1) (2021), pages 1 and 14.](https://www.jtlu.org/index.php/jtlu/article/view/1825)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Gluck, J., Levinson, H. S., and Stover, V., *Impacts of Access Management Techniques*, NCHRP Report 420 (1999).](http://onlinepubs.trb.org/onlinepubs/nchrp/nchrp_rpt_420.pdf) Read only as reported by Texas DOT (reference 7), whose own table gives the figure of nearly three times.
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [FHWA, *Highway Functional Classification: Concepts, Criteria and Procedures* (2023), Section 3.1.3.](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Mixed Use Regional Connector" (city guide).](https://sdg.minneapolismn.gov/street-types-mixed-use-regional-connector.html)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Municipality of Zeist (Netherlands), *Wegencategoriseringsplan*, Gemeenteblad 2025 no. 297319 (July 9, 2025), pages 1, 3 and 17, in Dutch.](https://zoek.officielebekendmakingen.nl/gmb-2025-297319.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Texas DOT, *Access Management Manual*, "Effects on Safety," Table 1-1.](https://www.txdot.gov/manuals/des/acm/chapter-1--access-management-general/section-2--the-benefits-of-access-management/effects-on-safety.html)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 201, "Design Controls" (January 2026), Table 201.4.2, class 7.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm201designcontrols.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *City Limits* Quick Guide: conflict density, activity level and speed limits.](https://nacto.org/publication/city-limits-quick-guide/)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 210, "Arterials and Collectors" (January 2026), Table 210.2.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm210arterialscollectors.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Design Speed."](https://nacto.org/publication/urban-street-design-guide/design-controls/design-speed/)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [FHWA, *Evaluation of Lane Reduction "Road Diet" Measures on Crashes*, FHWA-HRT-10-053 (2010).](https://www.fhwa.dot.gov/publications/research/safety/10053/10053.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pedestrian Safety Islands."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/pedestrian-safety-islands/)
14. <span id="ref-14"></span><EvidenceChip tier="legal" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072, PDF page 27.](https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide*, "Stop Placement & Intersection Configuration."](https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/stop-placement-intersection-configuration/)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [Dumbaugh, E., conference slides on crashes and land use in San Antonio, 2003 to 2007 (New Partners for Smart Growth, 2011), PDF pages 26 to 32.](https://newpartners.org/2011/docs/presentations/thurs/NP11_Dumbaugh.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [Smart Growth America, "What's the value of a great downtown?", reporting Joe Minicozzi of Urban3.](https://www.smartgrowthamerica.org/knowledge-hub/news/whats-the-value-of-a-great-downtown-joe-minicozzi-can-tell-you-exactly-in-dollars-and-cents/) Advocacy and consulting work, cited for what it argues.
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, countermeasure 7771, "Convert a TWLTL to a raised median," from Abdel-Aty et al. (2014).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=7771) The original study was not read.
19. <span id="ref-19"></span><EvidenceChip tier="legal" /> [Oregon DOT, *Crash Reduction Factor Manual* (November 2026), page 91.](https://www.oregon.gov/odot/Engineering/ARTS/CRF-Manual.pdf) The studies behind the factor were not read.
20. <span id="ref-20"></span><EvidenceChip tier="evidence" /> [Johns Hopkins Bloomberg School of Public Health, *A National Investigation on the Impacts of Lane Width on Traffic Safety* (2023), Table 13, pages 79 to 80.](https://narrowlanes.americanhealth.jhu.edu/report/JHU-2023-Narrowing-Travel-Lanes-Report.pdf)
21. <span id="ref-21"></span><EvidenceChip tier="evidence" /> [Eisele, W., and Frawley, W., Texas Transportation Institute, Project Summary Report 3904-S (2000).](https://library.ctr.utexas.edu/hostedPDFs/tti/3904-S.pdf) The answers are what owners reported, and the authors say they are not generalizable.
