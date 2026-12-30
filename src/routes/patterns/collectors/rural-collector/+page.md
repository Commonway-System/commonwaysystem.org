---
title: Rural Collector / Farm-to-Market Road
description: A Collector Typology moving vehicle and freight traffic through low-density agricultural or undeveloped land, the norm at Undeveloped and Rural density.
patternId: COL-FTM-02
status: recommended
date: 2026-08-29
image: /patterns/col-ftm-02-rural-collector-farm-to-market-road.png
llms: A Collector street typology serving vehicle and freight movement through low-density agricultural or undeveloped land, the norm at Undeveloped and Rural density and effectively absent past Suburban.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard, SpeedTerrainTable } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/col-ftm-02'

  const cROW = { href: '/guide/street-types/#for-readers-coming-from-dutch-crow-practice', label: 'CROW comparison table' }
  const na = (why) => ({ summary: 'Not applicable.', content: [why] })
  const unspec = { summary: 'Not specified.', content: ['Not specified in the typical-elements list.'] }
  const gap = (why) => ({ summary: 'Not researched.', content: [{ note: why }] })
  const terrainHead = ['Terrain', 'ADT under 400', 'ADT 400 to 2,000', 'ADT over 2,000']
  const terrainRows = [
    { label: 'Level', cells: [{ text: '40 mph' }, { text: '45 mph (top speed)' }, { text: '45 mph (top speed)' }] },
    { label: 'Rolling', cells: [{ text: '35 mph' }, { text: '40 mph' }, { text: '45 mph (top speed)' }] },
    { label: 'Mountainous', cells: [{ text: '20 mph' }, { text: '30 mph' }, { text: '40 mph' }] },
  ]
  const guidanceRows = [
    {
      label: 'Travel lane width',
      cells: [
        { summary: '11 ft.', content: ['11 ft at every speed on this Typology, up to its 45 mph top speed. Farm machines are wide.'] },
        { summary: '12 ft default; 11 or 10 ft at lower volume.', content: ['Texas designs rural collectors to 12 ft. It allows 11 ft on a two-lane road at 45 mph or less with under 2,000 vehicles a day in the design year, and in two other low-volume cases, and 10 ft only at 55 mph or less with under 400 a day.', { cite: 2 }, ' Iowa\'s table, which reproduces AASHTO, gives 20 to 24 ft for the two lanes together, by volume.', { cite: 17 }] },
        na('Scoped to urban streets.'),
        { summary: 'County guide: 11 ft.', content: ['The Complete Streets coalition gives no width. Boulder County, Colorado\'s standard drawing for a collector has 11 ft lanes.', { cite: 20 }] },
        { summary: 'One shared roadway, about 15 ft, no center line.', content: ['Medemblik draws 4.50 m (14.8 ft) between edge lines, shared by both directions, plus 0.50 m (1.6 ft) of paving each side.', { cite: 22 }, ' A 2007 study gives 2.5 to 4.5 m (8.2 to 14.8 ft) of paving for Dutch minor rural roads, and 4.5 to 6.2 m (14.8 to 20.3 ft) for the busier collector roads.', { cite: 1 }] },
      ],
    },
    {
      label: 'Number of travel lanes',
      cells: [
        { summary: 'Two lanes, one each way.', content: ['Two lanes, one per direction, the same as ', { href: '/patterns/collectors/default/', label: 'Default (Standard Collector)' }, '. No change for rural context.'] },
        { summary: 'Two lanes.', content: ['Iowa\'s table gives one width for both directions together,', { cite: 17 }, ' and Clackamas County, Oregon\'s rural collector has one lane each way.', { cite: 18 }] },
        na('Scoped to urban streets.'),
        { summary: 'County guide: two lanes.', content: ['Boulder County\'s collector drawing has one lane each way.', { cite: 20 }] },
        { summary: 'One roadway, no center line.', content: ['Medemblik draws one roadway for both directions, with no center line.', { cite: 22 }] },
      ],
    },
    {
      label: 'Bicycle facility',
      cells: [
        { summary: 'Below 45 mph: 5 or 6.5 ft shoulder. 45: separated path.', content: [
          { tier: { label: 'Below 45 mph', body: ['Paved shoulder with a painted edge line: 5 ft up to 1,100 vehicles a day and 6.5 ft above that. These follow FHWA\'s rural table for Minor and Major Collectors.', { cite: 3 }, ' No ', { href: '/patterns/elements/rumble-strip/', label: 'rumble strips' }, ' at 35 mph or less. On faster roads, shoulder strips go in only where 4 ft of smooth shoulder is left for biking, or 5 ft beside a curb or guardrail, with a 12 ft gap every 40 to 60 ft on bike routes. A strip never counts as separation.'] } },
          { tier: { label: '45 mph', body: ['A separated facility, a shared use path or equivalent physical separation, not only a shoulder. FHWA\'s Bikeway Selection Guide (2019) says a shared use path is often desirable on rural roads at 45 mph or greater.', { cite: 8 }, ' Speeding is one of the most common factors in motor vehicle crashes,', { cite: 10 }, ' which is why the answer at higher speeds is separation rather than a wider stripe.'] } },
        ] },
        { summary: 'Shoulders of 4 ft or more; path often desirable at 45.', content: ['FHWA asks for at least 4 ft of clear paved shoulder, not counting any buffer or rumble strip. Its table gives 5 ft for a Minor Collector (up to 1,100 vehicles a day, 35 mph) and 6.5 ft for a Major Collector (up to 2,600, 45 mph).', { cite: 3 }, ' FHWA\'s Bikeway Selection Guide says a shared use path is often desirable on rural roads at 45 mph or greater, and generally preferred above roughly 6,000 to 7,000 vehicles per day, depending on context.', { cite: 8 }] },
        { summary: 'Not applicable; rural guide instead.', content: ['Not applicable, scoped to urban streets. This is the exact context FHWA\'s Small Town and Rural Multimodal Networks guide (2016) exists to cover instead.', { cite: 3 }] },
        { summary: 'Bike lanes or wide paved shoulders.', content: ['The coalition\'s list of typical elements includes bicycle lanes or wide, paved shoulders,', { cite: 21 }, ' and it says a road through farmland may be complete with wide shoulders and links to trails and transit.', { cite: 25 }, ' Boulder County draws a 4 ft shoulder on each side.', { cite: 20 }] },
        { summary: 'Separate path, or red bike lanes on a narrow road.', content: ['Medemblik puts no bike lanes on a 60 km/h (37 mph) road, and prefers a separate path where car traffic is heavy.', { cite: 22 }, ' Its drawing has a 4.00 m (13.1 ft) two-way path. Alphen aan den Rijn designed 1.70 m (5.6 ft) red bike lanes on a narrow road instead.', { cite: 23 }] },
      ],
    },
    {
      label: 'Pedestrian facility',
      cells: [
        { summary: 'Shoulder below 45 mph; separated path at 45.', content: [
          { tier: { label: 'Below 45 mph', body: ['No sidewalk required at this Typology\'s stated density tiers (Undeveloped, Rural). People walk on the paved shoulder, the same width as in the bicycle row.'] } },
          { tier: { label: '45 mph', body: ['Sharing a shoulder stops being defensible. A pedestrian\'s risk of death reaches 50% at 42 mph, 75% at 50 mph, and 90% at 58 mph, according to federal crash data analyzed for the AAA Foundation for Traffic Safety.', { cite: 9 }, ' That is outcome data, not a design opinion. Provide the same separated facility the bicycle row calls for: one separated path serves both, so pedestrian and bicycle accommodation are one problem at this speed tier, not two.'] } },
        ] },
        { summary: 'PROWAG covers only walkways that are provided.', content: ['PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets) covers a pedestrian facility only if one is actually provided, and one typically is not at this density and demand.'] },
        na('Scoped to urban streets.'),
        { summary: 'County guide: a 6 ft walkway on one side.', content: ['Boulder County\'s collector drawing has a 6 ft walkway on one side.', { cite: 20 }] },
        { summary: 'On the roadway.', content: ['Medemblik allows people walking on the roadway of a 60 km/h road.', { cite: 22 }] },
      ],
    },
    {
      label: 'Speed management',
      cells: [
        { summary: '35 mph typical; 45 mph at most.', content: ['35 mph typical, and never above 45 mph. See the table in ', { href: '/patterns/collectors/rural-collector/#speed-and-modal-hierarchy', label: 'Speed and modal hierarchy' }, ' above. A road that has to run faster is an ', { href: '/patterns/arterials/default/', label: 'Arterial' }, '.'] },
        { summary: 'AASHTO minimums, some above 45 mph.', content: ['AASHTO sets minimum design speeds for rural collectors by terrain and traffic volume, starting at 20 mph on quiet mountain roads. On busier level and rolling roads they are above 45 mph.', { cite: 24 }, ' These are floors, not speeds to post. Texas allows a design speed reduced to 40 mph in rolling terrain only under 2,000 vehicles a day.', { cite: 5 }] },
        na('Scoped to urban streets.'),
        unspec,
        { summary: '60 km/h for rural access roads.', content: ['60 km/h (37 mph) zones are the Dutch answer for minor rural roads with mixed traffic. A study of 20 such zones found at least 19% fewer casualties, with speed humps and raised intersections doing part of the work.', { cite: 1 }, ' See the ', cROW, '.'] },
      ],
    },
    {
      label: 'Intersection treatment',
      cells: [
        { summary: 'Local: stop control. Collector or Arterial: roundabout.', content: [
          { tier: { label: 'Meets a Local street', body: [
            'Stop / Yield on the Local approach, always, regardless of the Collector\'s own speed tier. A rural Local street\'s volume is too low to justify a roundabout\'s cost or footprint under any condition this Typology covers. What changes with speed is how the stop control is built, not whether one exists.',
            { tier: { label: 'Below 45 mph', body: ['A plain, well-marked ', { href: '/patterns/intersections/stop-yield/', label: 'Stop / Yield (Two-Way)' }, '.'] } },
            { tier: { label: '45 mph', body: ['FHWA\'s low-cost rural intersection research applies directly: rumble strips and a painted median island on the Collector\'s approach, and a channelizing island with a supplemental stop sign on the Local approach. The results are promising but come from a small study.', { cite: 16 }] } },
            'This differs from the Collector-to-Local answer on ', { href: '/patterns/collectors/default/', label: 'Default (Standard Collector)' }, ', ', { href: '/patterns/intersections/continuous-sidewalk/', label: 'Continuous Sidewalk / Raised Junction' }, ', because that is an urban, pedestrian-priority treatment. It does not fit this Typology\'s rural context or negligible pedestrian volume, so a different, speed-appropriate answer is correct here, not an inconsistency with the urban page.',
          ] } },
          { tier: { label: 'Meets another Collector', body: [
            { tier: { label: 'Below 45 mph', body: ['A one-lane ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, ' where traffic justifies it, with a truck apron for farm equipment. Where it does not, a well-marked ', { href: '/patterns/intersections/stop-yield/', label: 'Stop / Yield (Two-Way)' }, '. A ', { href: '/patterns/elements/neighborhood-traffic-circle-mini-roundabout/', label: 'mini-roundabout' }, ' is not the answer here: this publication keeps them to streets of 30 mph or less, and away from places where heavy trucks are common. FHWA also says they work best at 30 mph or less.', { cite: 13 }, ' A North Carolina study of 25 mini-roundabouts in eight states found fewer injury crashes where they replaced stop signs on one or two approaches, but only 9 of the 25 were rural.', { cite: 14 }] } },
            { tier: { label: '45 mph', body: ['A full ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, ' where volume justifies it, FHWA\'s enhanced stop-control treatment where it does not, never a plain uncontrolled crossing. The strongest matching evidence is a North Carolina DOT evaluation of 13 intersections, every one in a rural area, every one converted from a minor-road stop control, every one with at least one approach posted at 55 mph, with average major-road volume around 6,000 vehicles a day and minor-road volume around 3,600. It found 41% fewer total crashes, 79% fewer fatal-and-injury crashes, and 62% fewer frontal-impact crashes.', { cite: 15 }, ' Those conditions, rural, high-speed, stop-to-roundabout, match this tier directly. Where volume does not justify a roundabout, FHWA\'s research on low-cost safety concepts for two-way stop-controlled rural intersections on high-speed two-lane roads applies: rumble strips on shoulders and painted median islands on the major approach, and channelizing islands with supplemental stop signs on the minor approach.', { cite: 16 }] } },
          ] } },
          { tier: { label: 'Meets an Arterial', body: ['A ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, ' is preferred, with a ', { href: '/patterns/intersections/signal/', label: 'Signal' }, ' only as a last resort: it needs written reasons why a roundabout will not work, and at least one federal warrant met. A signal is built as a ', { href: '/patterns/intersections/protected-intersection/', label: 'Protected Intersection' }, '. A rural Arterial is plausibly running 55 mph, which is close to the exact condition the rural high-speed roundabout study cited on this page was built around.', { cite: 15 }, ' This is not a new claim for this connection type, it is the same evidence this page already relies on, applied one tier up.'] } },
          { tier: { label: 'Meets a Freeway', body: ['Not applicable. A Collector does not connect to a Freeway at grade. That is an interchange condition and belongs to ', { href: '/patterns/intersections/grade-separated-interchange/', label: 'Grade-Separated Interchange' }, ', not a fifth case to solve here.'] } },
        ] },
        { summary: 'FHWA mini-roundabout guide; low-cost stop-control concepts.', content: ['FHWA\'s mini-roundabout summary says they work best where every approach is posted at 30 mph or less.', { cite: 13 }, ' At 45 mph and above, FHWA\'s research on low-cost safety concepts for two-way stop-controlled rural intersections on high-speed two-lane roads is the federal source.', { cite: 16 }] },
        gap('Not independently researched for this row on this page.'),
        gap('Not independently researched for this row on this page.'),
        { summary: 'Roundabouts where distributors meet.', content: [
          { tier: { label: 'Where two distributor roads meet', body: ['Sustainable Safety advises roundabouts.', { cite: 11 }] } },
          { tier: { label: 'Where an access road meets a distributor', body: ['SWOV research recommends either a well-controlled priority intersection or a driveway-like exit construction that forces the minor road to yield unambiguously.', { cite: 12 }] } },
        ] },
      ],
    },
    {
      label: 'Separation / buffer between modes',
      cells: [
        { summary: 'Shoulder below 45 mph; 8 ft gap or a barrier at 45.', content: [
          { tier: { label: 'Below 45 mph', body: ['The paved shoulder is the buffer. There is no separate painted-buffer question, the way there is on the urban Default page.'] } },
          { tier: { label: '45 mph', body: ['Once the facility is a separated path rather than a shoulder, the relevant separation is the physical gap and/or barrier between the path and the roadway, not a painted stripe width. See ', { href: '/patterns/corridors/road-adjacent-greenway/', label: 'Road-Adjacent Greenway' }, ' and ', { href: '/patterns/local-streets/shared-use-path/', label: 'Shared-Use Path' }, '. The space from the road is 8 ft at 45 mph. Where that does not fit, a physical barrier goes between them. The 8 ft figure is the Commonway System\'s own judgment; Road-Adjacent Greenway gives the sources.'] } },
        ] },
        { summary: 'Path: 6.5 ft preferred, 5 ft at least.', content: ['For a path beside a road, FHWA\'s rural guide prefers 6.5 ft of separation, with 5 ft the minimum, and recommends 16.5 to 20 ft on high-speed roads.', { cite: 3 }] },
        na('Scoped to urban streets.'),
        { summary: 'Not specified.', content: ['Not specified. Boulder County\'s collector drawing puts the walkway directly beside the shoulder.', { cite: 20 }] },
        { summary: 'A verge with trees, about 8 ft.', content: ['Medemblik draws a 2.50 m (8.2 ft) verge with a tree row between the roadway and the path.', { cite: 22 }] },
      ],
    },
    {
      label: 'On-street parking',
      cells: [
        { summary: 'None.', content: ['Not applicable. No adjacent development generates curbside parking demand.'] },
        na('No curbside parking demand at this density.'),
        na('No curbside parking demand at this density.'),
        na('No curbside parking demand at this density.'),
        na('No curbside parking demand at this density.'),
      ],
    },
    {
      label: 'Property access',
      cells: [
        { summary: 'Field access only, as needed.', content: ['Minimal, consolidated field access: one driveway per parcel where feasible, with agricultural-equipment-use conditions on the permit. On the urban ', { href: '/patterns/collectors/default/', label: 'Default (Standard Collector)' }, ' page, minimal means working toward as little access as possible. Here, direct farm access is this Typology\'s functional purpose, so minimal means no more than legitimately needed, not an aspiration toward eliminating it.'] },
        { summary: 'One field driveway per property, minimum needed.', content: ['TxDOT\'s current Access Management Standards treat field driveways specifically: permitted where a field has no other reasonable access, typically one per property under common ownership, kept to the minimum necessary, and conditioned on agricultural-equipment use.', { cite: 6 }, ' FHWA\'s Corridor Access Management Proven Safety Countermeasure, also cited on Default (Standard Collector), applies here too.', { cite: 7 }] },
        na('Scoped to urban streets.'),
        unspec,
        { summary: 'Direct access is expected on access roads.', content: ['This Typology\'s real Dutch counterpart is the access-road tier, where direct property access is the defining, expected feature, not something excluded. That differs from the distributor roads on the Default (Standard Collector) page, which carry no direct property access at all. See the ', cROW, '.'] },
      ],
    },
  ]
</script>

A Collector road connecting low-density or agricultural land to the wider network, prioritizing vehicle and freight movement over pedestrian, bicycle, and transit use, which have little demand at this density.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="collector" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" />

Suburban is an edge case. Compact, Urban, and Core are unlikely pairings.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[35]} stacked>
35 mph is this Typology's own set point for the common case (rolling terrain, low volume), not inherited from the base Collector rule. It is close to the 60 km/h (37 mph) Dutch limit for rural access roads carrying mixed traffic.<Citation index={1} /> 45 mph is the top speed. A road that needs to go faster is an [Arterial](/patterns/arterials/default/).

<SpeedTerrainTable head={terrainHead} rows={terrainRows} caption="Design speed by terrain and traffic volume (ADT, vehicles per day)" />

These start from AASHTO's minimum design speeds,<Citation index={4} /><Citation index={24} /> with two changes by the Commonway System. Rolling ground under 400 vehicles a day is 35 mph, where AASHTO's minimum is 30. Where AASHTO's minimum is above 45 mph, this table stops at 45: that road should be planned as an Arterial.

</SpeedLimitSection>
<ModalHierarchySection classification="collector" rows={[{ tiers: ['vehicle', 'freight', 'pedestrian', 'bicycle', 'transit'] }]}>
Vehicles and freight come first because this road's job is moving people and farm goods across open country, where few people walk. This order is the Commonway System's own judgment.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column comes first: it is the answer. The four columns after it show the layered sources it was built from. Open gaps are marked in the cells rather than guessed at.

<GuidanceTable rows={guidanceRows} caption="Rural Collector design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets, and Dutch practice" />

## Design notes

This entry is the mirror image of Main Street: the norm at Undeveloped and Rural density, and effectively disappearing past Suburban as land use shifts away from agricultural or undeveloped character. The speed rule, and the terrain-by-volume ranges behind it, are laid out in the Layered guidance across sources section above.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its shoulders or path, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> (explicitly named on this page as this pattern's mirror image)
- [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" /> (the base order this pattern overrides)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Depaving / pavement-to-gravel conversion](/retrofits/corridor/depaving-pavement-to-gravel/) <IdPill id="RFT-CDR-10" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Jaarsma, C.F. and Spaas, J. (2007), "The promising contribution of sustainably-safe 60 km/h-zones to improve road safety in rural areas in The Netherlands," PIARC World Road Congress.](https://proceedings-paris2007.piarc.org/ressources/files/3/IP195-Jaarsma-E.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, *Roadway Design Manual*, Chapter 6, Section 6.1.6, "Travel Lane Width and Number of Lanes" (rural collector lane widths by operating speed and traffic volume).](https://www.txdot.gov/manuals/des/rdw/chapter-6--collectors--4r-/6-1-design-considerations/6-1-6-travel-lane-width-and-number-of-lanes.html)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), Table 3-1, page 3-5, and pages 2-19, 2-20 and 4-13.](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [AASHTO, *A Policy on Geometric Design of Highways and Streets* ("Green Book"), Table 6-1, minimum design speeds for rural collectors by terrain and traffic volume.](https://store.transportation.org/Common/DownloadContentFiles?id=1776)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, *Roadway Design Manual*, Chapter 6, Section 6.1.3, "Design Speed."](https://www.txdot.gov/manuals/des/rdw/chapter-6--collectors--4r-/6-1-design-considerations/6-1-3-design-speed.html)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, *Access Management Manual*, "Field Driveways."](https://www.txdot.gov/manuals/des/acm/chapter-2--access-management-standards/section-3--number--location--and-spacing-of-access/field-driveways.html)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Federal Highway Administration, "Corridor Access Management," Proven Safety Countermeasures.](https://highways.dot.gov/sites/fhwa.dot.gov/files/2022-06/12_Corridor%20Access%20Management_508.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Federal Highway Administration, *Bikeway Selection Guide* (February 2019), page 24: paved shoulder widths by speed and volume, and shared use paths on rural roads at 45 mph or greater or above roughly 6,000 to 7,000 vehicles per day.](https://safety.fhwa.dot.gov/ped_bike/tools_solve/docs/fhwasa18077.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Tefft, B.C. (2011), "Impact Speed and a Pedestrian's Risk of Severe Injury or Death," AAA Foundation for Traffic Safety.](https://aaafoundation.org/research/impact-speed-pedestrians-risk-severe-injury-death/)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [National Transportation Safety Board (2017), "Reducing Speeding-Related Crashes Involving Passenger Vehicles," Safety Study NTSB/SS-17/01.](https://www.ntsb.gov/safety/safety-studies/Pages/DCA15SS002.aspx)
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [SWOV, "Roundabouts and other intersections," fact sheet.](https://swov.nl/en/fact-sheet/roundabouts-and-other-intersections)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [SWOV Report R-98-10 (1998), junction treatment recommendations where an access road meets a distributor road.](https://swov.nl/system/files/publication-downloads/r-98-10.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [Federal Highway Administration, *Mini-Roundabouts Technical Summary* (FHWA-SA-10-007, 2010).](https://safety.fhwa.dot.gov/intersection/innovative/roundabouts/fhwasa10007/fhwasa10007.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Pulugurtha, Mishra & Mathew, University of North Carolina at Charlotte, "Mini-Roundabout CMF Development" (NCDOT RP2020-32, 2021).](https://connect.ncdot.gov/projects/research/RNAProjDocs/RP2020-32_Final%20Report.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [North Carolina Department of Transportation, "Evaluation of Roundabouts on High-Speed Roadways."](https://connect.ncdot.gov/resources/safety/TrafficSafetyResources/One%20Pager_Highspeed%20Roundabouts.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="legal" /> [Federal Highway Administration, "Two Low-Cost Safety Concepts for Two-Way STOP-Controlled, Rural Intersections on High-Speed Two-Lane, Two-Way Roadways" (FHWA-HRT-08-063, 2008).](https://highways.dot.gov/sites/fhwa.dot.gov/files/FHWA-HRT-08-063.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [Iowa DOT, Instructional Memorandum 3.210, *Geometric Design Guidelines for Rural Collector and Local Roads* (March 2023), reproducing AASHTO.](https://ia.iowadot.gov/local_systems/publications/im/3210.pdf)
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> [Clackamas County, Oregon, Figure 5-2c, "Typical Rural Collector Cross Section" (amended March 2014).](https://dochub.clackamas.us/documents/drupal/1fae84b7-64a4-42fe-8818-d20c267ec19b)
19. <span id="ref-19"></span><EvidenceChip tier="legal" /> [Minnesota Statutes 160.04, "Width of Roads."](https://www.revisor.mn.gov/statutes/cite/160.04)
20. <span id="ref-20"></span><EvidenceChip tier="legal" /> [Boulder County, Colorado, *Multimodal Transportation Standards* (July 2012), page A-3, Collector drawing.](https://assets.bouldercounty.gov/wp-content/uploads/2019/10/multimodaltransstds_bookmarked.pdf)
21. <span id="ref-21"></span><EvidenceChip tier="precedent" /> [Smart Growth America, National Complete Streets Coalition, "About," typical elements.](https://www.smartgrowthamerica.org/programs-and-coalitions/national-complete-streets-coalition/about/)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [Gemeente Medemblik, *Leidraad Inrichting Openbare Ruimte 2026*, section 4.3.2 (in Dutch),](https://zoek.officielebekendmakingen.nl/gmb-2026-213035.html) with [cross-section drawing, Annex 7, sheet 2.](https://repository.officiele-overheidspublicaties.nl/externebijlagen/exb-2026-15791/currentItem)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [Gemeente Alphen aan den Rijn, *VO Ontwerpnotitie Ziendeweg*, preliminary design (August 2021), page 5 (in Dutch).](https://repository.officiele-overheidspublicaties.nl/externebijlagen/exb-2024-21830/1/bijlage/exb-2024-21830.pdf)
24. <span id="ref-24"></span><EvidenceChip tier="legal" /> [North Carolina DOT, *Roadway Design Manual*, Part I, Table 6-1, "Minimum Design Speeds for Rural Collectors," reproducing AASHTO (2011).](https://connect.ncdot.gov/projects/roadway/roadway%20design%20manual/01.%20general%20design.pdf)
25. <span id="ref-25"></span><EvidenceChip tier="precedent" /> [Smart Growth America, "Complete Streets work in all communities."](https://www.smartgrowthamerica.org/knowledge-hub/news/complete-streets-work-in-all-communities/)
