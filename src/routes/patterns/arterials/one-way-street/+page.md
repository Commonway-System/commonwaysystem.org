---
title: One-Way Street
description: An Arterial where cars travel in one direction only, usually paired with a nearby street that carries the other direction.
patternId: ART-OWS-06
status: situational
date: 2026-08-29
image: /patterns/art-ows-06-one-way-street-2.png
llms: An Arterial where cars travel in one direction only, usually paired with a nearby street that carries the other direction. Speed is 30 mph in Compact places and 25 mph in Urban and Core places, or 20 on the busiest, with two general traffic lanes at most and a protected bike lane on each side, one running against the cars.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/art-ows-06'

  const guidanceRows = [
    {
      label: 'One-way or two-way',
      cells: [
        { summary: 'Two-way is the normal Arterial.', content: ['Two-way is the normal Arterial. One-way is for special cases, with the reason written down.'] },
        { summary: 'Mixed: easier crossings, higher speeds.', content: ['FHWA\'s pedestrian safety guide says changing a street to one-way generally reduces pedestrian crashes, but one-way streets tend to have higher speeds.', { cite: 1 }] },
        { summary: 'Narrow it first; cheaper than converting.', content: ['Many downtown one-way streets carry far less traffic than they were built for. Narrowing them with bike lanes and transit lanes costs less than changing them to two-way.', { cite: 2 }] },
        { summary: 'City guide: one-way preferred downtown.', content: ['City guide, Minneapolis: one-way traffic is generally preferred downtown. This is a precedent the Commonway System doesn\'t follow.', { cite: 3 }] },
        { summary: 'Not researched.', content: ['Not researched.', { note: ' No Dutch source comparing one-way and two-way main streets was found.' }] },
      ],
    },
    {
      label: 'Speed',
      cells: [
        { summary: '30 mph Compact; 25 mph Urban and Core, 20 on the busiest.', content: ['30 mph in Compact places and 25 mph in Urban and Core places. 20 mph on the busiest Urban and Core streets.'] },
        { summary: 'No number; warns of speeding.', content: ['No number. FHWA warns against creating a speeding problem when a street becomes one-way, and says slowing features or a redesign may be needed.', { cite: 1 }] },
        { summary: '25 mph on multi-lane downtown streets; 20 where busy.', content: ['25 mph for multi-lane downtown streets, one-way and two-way.', { cite: 4 }, ' Its method for setting limits street by street gives very active places 25 mph only where people and cars rarely cross paths, and 20 mph elsewhere.', { cite: 26 }] },
        { summary: 'City guide: 25 mph.', content: ['City guide, Minneapolis: a 25 mph design speed for downtown streets.', { cite: 3 }] },
        { summary: 'Not specified for one-way streets.', content: ['CROW\'s guide to 30 km/h (19 mph) distributor roads doesn\'t cover one-way streets.', { cite: 5 }] },
      ],
    },
    {
      label: 'General traffic lanes',
      cells: [
        { summary: 'Two in all, at most.', content: ['Two in all, at most, and one where traffic allows. Any other lane is for transit.'] },
        { summary: 'No limit; flags a multi-lane crash type.', content: ['No limit. FHWA notes the "multiple-threat" crash on one-way streets with several lanes: one driver stops for a person crossing and the driver in the next lane doesn\'t.', { cite: 1 }] },
        { summary: 'No number; most have lanes to spare.', content: ['No number. Many downtown one-way streets have spare lanes that can become bike lanes, transit lanes or wider sidewalks.', { cite: 2 }] },
        { summary: 'City guide: over two only with bus lanes or off-peak parking.', content: ['City guide, Minneapolis: more than two lanes in a direction generally only together with bus lanes or off-peak parking lanes.', { cite: 3 }] },
        { summary: 'Not specified for one-way streets.', content: ['CROW\'s guide to 30 km/h distributor roads doesn\'t cover one-way streets.', { cite: 5 }] },
      ],
    },
    {
      label: 'Lane width',
      cells: [
        { summary: '10 ft; 11 ft outer lane for buses and trucks.', content: ['10 ft, with 11 ft for the outer lane on bus and truck routes and where winters are snowy, as on ', { href: '/patterns/arterials/default/', label: 'Default' }, '. Spare width goes to the bike lanes or sidewalks, never to one extra-wide lane.'] },
        { summary: '10 to 12 ft; 11 to 12 on bigger arterials.', content: ['Typical widths are 10 to 12 ft on minor arterials and 11 to 12 ft on other principal arterials.', { cite: 6 }, ' Oregon DOT uses 11 ft downtown on state highways, with a 7 ft separated bike lane, 2 ft buffer and 8 ft sidewalk.', { cite: 22 }] },
        { summary: '10 ft; one 11 ft lane for buses or trucks.', content: ['10 ft in urban areas, with one 11 ft lane per direction on bus or truck routes. Lanes over 11 ft should not be used.', { cite: 7 }] },
        { summary: 'City guide: 10 ft, sometimes one of 11.', content: ['City guide, Minneapolis: 10 ft, with one 11 ft lane considered where buses or heavy trucks are frequent.', { cite: 3 }] },
        { summary: 'Copenhagen, Denmark: 10.5 ft.', content: ['No Dutch width was found. Copenhagen, Denmark: one 3.2 m (10.5 ft) lane on Gothersgade, measured from the city\'s approved drawing.', { cite: 23 }] },
      ],
    },
    {
      label: 'Bike lanes',
      cells: [
        { summary: 'One protected lane each side, one against the cars.', content: ['A 7 ft one-way protected bike lane on each side. One of them runs against the cars. A two-way lane on one side is discouraged.'] },
        { summary: 'Allowed; separated from traffic.', content: ['A bike lane against the traffic is allowed on a one-way street. At 30 mph or less it needs a double yellow line, an island or a physical separation; at 35 mph or more, a buffer, an island or a physical separation.', { cite: 8 }] },
        { summary: 'Suitable for all ages, with careful corners.', content: ['Well-designed protected lanes against the traffic, or two-way, suit all ages at any speed or volume, with special care at intersections.', { cite: 9 }] },
        { summary: 'City guide: a two-way lane, strongly considered.', content: ['City guide, Minneapolis: two-way protected bike lanes should be strongly considered on one-way streets. Its Downtown Core drawing with a bus lane puts a 10 ft two-way lane behind a 2 ft buffer.', { cite: 3 }] },
        { summary: 'Allowed on 30 km/h streets.', content: ['Amsterdam lists a bike lane against the cars as one of its layouts for one-way streets at 30 km/h (19 mph).', { cite: 10 }, ' Copenhagen, Denmark approved Gothersgade in 2012 with a bike track on each side, one against the cars.', { cite: 23 }, { cite: 24 }] },
      ],
    },
    {
      label: 'Signals, where they stay',
      cells: [
        { summary: 'Timed to the posted speed; bike signals both ways.', content: ['Timed to the posted speed, so a faster driver hits red. Bike signals face both ways, and a busy turn across a bike lane gets its own phase.'] },
        { summary: 'Easier here, harder on cross streets. Bike signals allowed.', content: ['One-way helps signal timing along the street and hinders it on the cross streets.', { cite: 1 }, ' A bike signal may serve riders going against the traffic.', { cite: 11 }] },
        { summary: 'Timed at or below the target speed.', content: ['Timed at or below the target speed, and 15 to 20 mph downtown.', { cite: 12 }, ' A separate phase above about 2.5 turning cars a cycle across a one-way bike lane.', { cite: 13 }] },
        { summary: 'City guide: a signal for riders against traffic.', content: ['City guide, Washington, DC: a lane against the traffic needs either a bike signal or a sign telling riders to follow the walk signal.', { cite: 14 }] },
        { summary: 'Not researched.', content: ['Not researched.', { note: ' No Dutch source on signal timing for one-way streets was read.' }] },
      ],
    },
  ]
</script>

An Arterial where cars travel in one direction only, usually paired with a nearby street that carries the other direction.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="arterial" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case. Undeveloped and Rural are unlikely pairings.

</div>

:::warning
One-Way Street is rated Situational / Discouraged because one-way streets tend to have higher speeds,<Citation index={1} /> make trips longer, and can leave people crossing several lanes that move the same way. It is not because one-way streets are known to have more crashes. That evidence is mixed.
:::

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[30, 25, 20]} stacked>
30 mph at Compact, 25 mph at Urban and Core, and 20 mph on [the busiest streets](#when-to-use-20-mph). That is lower than a two-way Arterial, because one-way streets tend to have higher speeds.<Citation index={1} /> Where signals stay, time them to the posted speed, so a faster driver hits red.

</SpeedLimitSection>
<ModalHierarchySection classification="arterial" rows={[{ tiers: ['transit', 'pedestrian', 'bicycle', 'vehicle', 'freight'] }]}>
Follows the Arterial base order. One-way traffic is easy to run for speed, so this order has to be built into the street: transit lanes, bike lanes and short crossings before more room for cars.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column comes first: it is the answer. The other four show what each source says about one-way streets in particular.

<GuidanceTable rows={guidanceRows} caption="One-Way Street design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, city guides, and Dutch practice" />

## Design notes

Rules for medians, driveways, parking and trees are on [Default](/patterns/arterials/default/) <IdPill id="ART-DEF-01" />. This page covers what changes when the traffic runs one way.

### Is it safer?

Nobody has settled it. The studies point both ways, and none that was read followed US streets before and after they changed to one-way.

- **For one-way:** people crossing look one way, and FHWA says the change generally reduces pedestrian crashes.<Citation index={1} /> There are also fewer conflicts at intersections. Oregon credits the change with 47% fewer crashes,<Citation index={21} /> but that figure comes from comparing different streets in Shanghai in 2009, not from streets that were changed.<Citation index={15} />
- **Against:** in Hamilton, Ontario, children walking were injured 2.5 times as often on one-way streets as on two-way ones.<Citation index={16} /> In Louisville, Kentucky, crashes fell after one-way streets went back to two-way.<Citation index={17} />

The speed concern is federal guidance. No US study measuring speeds before and after a conversion was found.

### What one-way costs

Drivers and riders often have to go past their destination and come back. A computer model of San Francisco found that its street network, one-way streets included, makes the average trip about 1.7% longer than an all two-way network would.<Citation index={18} />

One-way streets move more cars through each intersection, but that doesn't always mean more trips served. In another model, two-way networks served more trips when trips were short, and at any length when left turns were banned.<Citation index={19} />

A one-way pair works best when the two streets are no more than a quarter mile apart.<Citation index={1} />

### Keeping speeds down

Three things do most of the work: few lanes, narrow lanes, and signals timed to the posted speed. A new or rebuilt intersection with another Collector or Arterial starts from a roundabout, as on any Arterial. See [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" />.

### When to use 20 mph

In an Urban or Core place, design for 20 mph instead of 25 where all three are true:

- Shops or other destinations line the street.
- Many people walk there.
- There are three or more crossing points in a quarter mile.

NACTO's method gives streets like these 20 mph.<Citation index={26} /> The three-part test is the Commonway System's own. As everywhere, the street has to be built for the speed, not only signed: narrow lanes, signals timed to 20, and slowing features that work for buses and fire trucks.

### Fire trucks

With only one lane, a stopped car can block a fire truck, because there is a curb on both sides. So the one-lane street gets a paved edge about 4 ft wide, with a low sloped curb a truck can drive onto, for 14 ft clear in all. San Francisco uses that figure for the calm side lanes of a boulevard.<Citation index={25} /> Using it on an Arterial is the Commonway System's own choice, and it is tight: the stopped car usually has to pull over too. The fire department has to agree in writing. Where local code asks for 20 ft clear, as the model fire code does,<Citation index={27} /> build 20. A second lane or a bus lane gives trucks room without the edge.

### Crossings

Two lanes moving the same way hide people from the second driver. A flashing beacon alone is never enough there. [Midblock Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> says what each crossing needs.

### Riding against the traffic

A [protected bike lane](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> on each side lets people ride both ways without a detour. The best study read covers 508 street segments in inner London over 22 years: letting people ride against one-way traffic brought no change in crash or casualty rates for riders. Riders going against the traffic crashed no more often than those going with it. Being close to a junction doubled the crash rate. Only about 5% of the plans for those segments named a separated bike lane or track, so the study says more about riding against traffic than about protected lanes.<Citation index={20} />

So the care goes to the corners and driveways:

- Markings and signs at every corner and driveway tell drivers to expect riders from both directions.
- Where there are signals, bike signals face both ways. See [Bicycle Signal](/patterns/elements/bicycle-signal/) <IdPill id="ELM-BCS-16" />.
- Where many cars turn across a bike lane, the turn gets its own phase.

### Changing an existing one-way street

Two routes are open. [One-way to two-way conversion](/retrofits/corridor/one-way-to-two-way-conversion/) <IdPill id="RFT-CDR-04" /> restores access and tends to slow traffic, at a cost: signals have to be rebuilt.<Citation index={1} /> Where that is out of reach, taking lanes for transit, bikes and sidewalks fixes much of the problem for less.<Citation index={2} />

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (the two-way form, and the normal choice)
- [Downtown Thoroughfare](/patterns/collectors/downtown-thoroughfare/) <IdPill id="COL-DTH-07" /> (the Collector for a dense downtown, two-way by default)
- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (where transit takes lanes for most of the route)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FHWA, *PEDSAFE: Pedestrian Safety Guide and Countermeasure Selection System* (2004), Chapter 5, page 66, from a regional agency's copy.](https://www.r2ctpo.org/wp-content/uploads/pedsafe_ch5.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Downtown 1-Way Street."](https://nacto.org/publication/urban-street-design-guide/streets/downtown-1-way-street/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Downtown Core" (city guide).](https://sdg.minneapolismn.gov/street-types-downtown-core.html)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *City Limits: Setting Safe Speed Limits on Urban Streets* (Summer 2020), major street speeds, page 49.](https://nacto.org/wp-content/uploads/NACTO_CityLimits_SinglePages-1.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), provisional design features for 30 km/h distributor roads, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [FHWA, *Highway Functional Classification: Concepts, Criteria and Procedures*, 2023 Edition, Table 3-5.](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Lane Width."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9E.08, "Counter-Flow Bicycle Lanes."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Designing Protected Bike Lanes."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/designing-protected-bike-lanes/)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [City of Amsterdam, *Afwegingskader: Fietsstraten, fietspaden en fietsstroken*, page 11 (PDF page 13), in Dutch.](https://openresearch.amsterdam/image/2020/3/12/fietsstraten_paden_stroken.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 4H.01, "Use of Bicycle Signal Faces."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Coordinated Signal Timing."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/coordinated-signal-timing/)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Contextual Guidance for Phase Separation."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/signal-phasing-and-timing-strategies/contextual-guidance-for-phase-separation/)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [District Department of Transportation (Washington, DC), *Bicycle Facility Design Guide*, Version 2 (2020), Section 4.4.4, "Contraflow and Two-way Bicycle Traffic" (city guide).](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, CMF 5234, "Convert from two-way to one-way traffic," from K. Xie et al., a 2013 study of signalized corridors in Shanghai.](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=5234) Only the Clearinghouse entry was read, not the study.
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [A. Wazana et al., "Are child pedestrians at increased risk of injury on one-way compared to two-way streets?," *Canadian Journal of Public Health* 91(3), 2000.](https://pmc.ncbi.nlm.nih.gov/articles/PMC6979836) Only the abstract was read.
17. <span id="ref-17"></span><EvidenceChip tier="evidence" /> [Riggs, W. and Gilderbloom, J., "Two-Way Street Conversion: Evidence of Increased Livability in Louisville," *Journal of Planning Education and Research* 36(1), 2016.](https://www.urbanismnext.org/resources/two-way-street-conversion-evidence-of-increased-livability-in-louisville) Only the abstract was read.
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [G. Boeing and W. Riggs, "Converting One-Way Streets to Two-Way Streets to Improve Transportation Network Efficiency and Reduce Vehicle Distance Traveled," 2022.](https://arxiv.org/abs/2204.10944) Only the abstract was read.
19. <span id="ref-19"></span><EvidenceChip tier="evidence" /> [V. Gayah and C. Daganzo, "Analytical Capacity Comparison of One-Way and Two-Way Signalized Street Networks," *Transportation Research Record* 2301, 2012.](https://its.berkeley.edu/publications/analytical-capacity-comparison-one-way-and-two-way-signalized-street-networks) Only the abstract was read.
20. <span id="ref-20"></span><EvidenceChip tier="evidence" /> [C. Tait et al., "Contraflows and cycling safety: Evidence from 22 years of data involving 508 one-way streets," *Accident Analysis and Prevention* 179, 2023.](https://eprints.whiterose.ac.uk/id/eprint/193728/1/1-s2.0-S000145752200330X-main.pdf)
21. <span id="ref-21"></span><EvidenceChip tier="legal" /> [Oregon DOT, *Crash Reduction Factor Manual* (November 2026), H47, page 112.](https://www.oregon.gov/odot/Engineering/ARTS/CRF-Manual.pdf)
22. <span id="ref-22"></span><EvidenceChip tier="legal" /> [Oregon DOT, *Highway Design Manual*, Part 300 (January 2025), Table 300-8, page 300-22.](https://www.oregon.gov/odot/Engineering/Documents_RoadwayEng/HDM-0300.pdf)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [City of Copenhagen (Denmark), Gothersgade project proposal, appendices 3a to 3d, 2012, in Danish.](https://www.kk.dk/sites/default/files/agenda/cfdd39f1-1eb9-4826-b86b-f4b8baa69dab/2d82dd00-98e8-48db-b274-60df21bc8c42-bilag-3.pdf) The drawings print no widths; widths here are measured from the drawing, to about half a foot.
24. <span id="ref-24"></span><EvidenceChip tier="legal" /> [City of Copenhagen (Denmark), City Council, June 20, 2012, item 29, approval of the Gothersgade project, in Danish.](https://www.kk.dk/dagsordener-og-referater/Borgerrepr%C3%A6sentationen/m%C3%B8de-20062012/referat/punkt-29) Whether the street was built exactly as drawn was not checked.
25. <span id="ref-25"></span><EvidenceChip tier="precedent" /> [City of San Francisco, *Better Streets Plan*, "Multi-way Boulevards" (city guide, archived).](https://sfbetterstreets.org/design-guidelines/street-types/multi-way-boulevards/)
26. <span id="ref-26"></span><EvidenceChip tier="precedent" /> [NACTO, *City Limits* Quick Guide: conflict density, activity level and speed limits.](https://nacto.org/publication/city-limits-quick-guide/)
27. <span id="ref-27"></span><EvidenceChip tier="legal" /> [2021 Seattle Fire Code, Appendix D, page D-1, which reprints the model International Fire Code's note on its 20 ft minimum.](https://seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf) The model code's own Section 503 was not read.
