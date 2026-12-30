---
title: All-Way Stop
description: An intersection where every approach has a stop sign, used where a study of traffic, crashes or sight lines supports it, and never to slow traffic.
patternId: INT-AWS-04
status: situational
date: 2026-08-29
image: /patterns/int-aws-04-all-way-stop.png
llms: An intersection where every approach has a stop sign, used where a study of traffic, crashes or sight lines supports it, and never to slow traffic. The federal volume test is at least 300 people and vehicles an hour on the major street and 200 on the minor street, for any 8 hours of a typical day.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-aws-04'

  const guidanceRows = [
    {
      label: 'When to use it',
      cells: [
        { summary: 'Where one already works, or as a step toward a roundabout.', content: ['An all-way stop that works well stays, unless the site gives a reason to change it. Where two Collector or Arterial streets meet and the control is being chosen anew, start from a ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, '. Where two Local streets meet, see ', { href: '/patterns/local-streets/default/', label: 'Default (Standard Local Street)' }, '.'] },
        { summary: 'After an engineering study, using five tests.', content: ['An engineering study should come first. It weighs crashes, sight distance, a planned signal or roundabout, traffic volume, and other factors. Meeting a test never requires an all-way stop.', { cite: 1 }] },
        { summary: 'On bike boulevards, only if warranted.', content: ['On a bike boulevard, an all-way stop only where it is warranted.', { cite: 2 }, ' On long major streets without signals, all-way stops may be needed so people can cross.', { cite: 3 }] },
        { summary: 'City example: only for crashes or congestion.', content: ['City policy, Portland: a two-way stop is enough in most cases. An all-way stop is considered only where a two-way stop has many crashes or congestion.', { cite: 4 }] },
        { summary: 'No all-way version described.', content: ['A stop sign is used only where most drivers already stop on their own before entering.', { cite: 5 }, ' That is the 1997 rule; the current text was not read. Neither it nor the Dutch guide to 30 km/h main streets describes stopping every approach.', { cite: 6 }] },
      ],
    },
    {
      label: 'Slowing traffic',
      cells: [
        { summary: 'Never the reason for one.', content: ['Never a reason to install one, on any street. Use ', { href: '/patterns/elements/vertical-speed-control/', label: 'raised crossings' }, ', narrower roadways or mini-roundabouts.'] },
        { summary: 'Not allowed.', content: ['Stop and yield signs "shall not be used for speed control."', { cite: 1 }] },
        { summary: 'Slow bike streets with other tools.', content: ['On bikeways, take stops away from the bike route and manage speed and volume in other ways, such as mini-roundabouts.', { cite: 7 }] },
        { summary: 'City examples: not used to slow traffic.', content: ['Seattle does not install stop signs to slow traffic.', { cite: 8 }, ' Portland says using them against speeding does not necessarily work.', { cite: 4 }] },
        { summary: 'Not specified.', content: ['Not specified in the two documents read.', { cite: 5 }, { cite: 6 }] },
      ],
    },
    {
      label: 'Traffic volume',
      cells: [
        { summary: 'The federal test, with similar traffic on both streets.', content: ['The federal test, on two streets with similar traffic. Where one street carries far more, stop only the smaller one: ', { href: '/patterns/intersections/stop-yield/', label: 'Stop / Yield (Two-Way)' }, '.'] },
        { summary: '300 an hour major, 200 minor, for 8 hours.', content: ['At least 300 an hour from the major street and 200 from the minor street, for the same 8 hours of a typical day. People walking, biking and driving all count. Where the 85th percentile speed on the major street is above 40 mph, 70% of those numbers may be used. Very unequal traffic makes an all-way stop less effective.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['No number in the pages read.', { cite: 2 }, { cite: 7 }] },
        { summary: 'City example: 300 and 200, plus a delay test.', content: ['City policy, Portland: the same 300 and 200, plus an average wait of at least 30 seconds a vehicle on the minor street in the busiest hour.', { cite: 4 }] },
        { summary: 'Not specified.', content: ['Not specified in the two documents read.', { cite: 5 }, { cite: 6 }] },
      ],
    },
    {
      label: 'Crash history',
      cells: [
        { summary: 'The federal test.', content: ['The federal test. Count only crashes an all-way stop could have prevented.'] },
        { summary: 'Four legs: 5 in 12 months or 6 in 36.', content: ['Four legs: 5 or more preventable crashes in 12 months, or 6 or more in 36. Three legs: 4 in 12 months, or 5 in 36.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['No number in the pages read.', { cite: 2 }, { cite: 7 }] },
        { summary: 'City example: 5 in two years.', content: ['City policy, Portland: on local streets, 5 or more preventable crashes in two years. On through streets, at least 1.5 per million vehicles entering.', { cite: 4 }] },
        { summary: 'Not specified.', content: ['Not specified in the two documents read.', { cite: 5 }, { cite: 6 }] },
      ],
    },
    {
      label: 'Walking across',
      cells: [
        { summary: 'Marked crosswalks and curb ramps on every leg.', content: ['Marked crosswalks and curb ramps on every leg, corners kept clear of parked cars, and one lane on each approach. See ', { href: '/patterns/elements/crosswalk/', label: 'Crosswalk' }, ' and ', { href: '/patterns/elements/curb-extension/', label: 'Curb Extension' }, '.'] },
        { summary: 'Crosswalk side slope 2.1% at most.', content: ['The accessible path in a crosswalk with stop control slopes sideways no more than 2.1%.', { cite: 9 }, ' A stop line, where used, sits at least 4 ft before the crosswalk.', { cite: 1 }, ' Walking and biking movements can themselves support an all-way stop.', { cite: 1 }] },
        { summary: 'No parking within 20 to 50 ft of corners.', content: ['On bikeways, no parking within 20 to 50 ft of the corners. Where the stop has to stay on the bikeway, raise the intersection.', { cite: 7 }] },
        { summary: 'County example: counts as a protected crossing.', content: ['County guide, Montgomery County, Maryland: where traffic runs at 30 mph or more, an all-way stop counts as a protected crossing, like a signal.', { cite: 10 }] },
        { summary: 'Not specified.', content: ['Not specified in the two documents read.', { cite: 5 }, { cite: 6 }] },
      ],
    },
    {
      label: 'Bike routes',
      cells: [
        { summary: 'Take the stop off the main bike route where safe.', content: ['On a main bike route, stop signs face the cross street where a check of the corner shows that is safe. On a ', { href: '/patterns/local-streets/bicycle-boulevard/', label: 'Bicycle Boulevard' }, ', they all face the cross streets.'] },
        { summary: 'State example: people biking may treat a stop as a yield.', content: ['State example, Washington: a person biking may treat a stop sign as a yield sign, with exceptions for railroad crossings and school buses.', { cite: 11 }] },
        { summary: 'Turn all-way stops into two-way, yield or a mini-roundabout.', content: ['Take stop control off the bikeway: turn an all-way stop into a two-way stop, a yield or a mini-roundabout, along with speed and volume management.', { cite: 7 }] },
        { summary: 'City example: no added bike treatment required.', content: ['City guide, Washington, DC: no added bike treatment is required at two-way or all-way stops.', { cite: 12 }] },
        { summary: 'Not specified.', content: ['Not specified in the two documents read.', { cite: 5 }, { cite: 6 }] },
      ],
    },
  ]
</script>

An intersection where every approach has a stop sign. Everyone stops, then goes in turn.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" />

Rural and Urban are edge cases. Undeveloped and Core are unlikely pairings. Federal rules decide by traffic, crashes and sight lines, not density.

</div>

## Layered guidance across sources

The Commonway System column is the answer. The others show the sources behind it. City and county guides fill the Complete Streets column, each labeled.

<GuidanceTable rows={guidanceRows} caption="All-Way Stop guidance by source, from the Commonway System answer through federal and state rules, NACTO, city and county guides, and Dutch practice" />

## Design notes

### Not a way to slow traffic

An all-way stop is not a speed control tool, on any street. The federal manual forbids using stop signs that way.<Citation index={1} /> Portland warns that drivers may speed up between signs to make up the lost time.<Citation index={4} /> A street that is too fast needs [raised crossings or humps](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" />, a narrower roadway or [mini-roundabouts](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/) <IdPill id="ELM-NTC-46" />.

### Where it fits

An all-way stop suits two streets with one lane each way and similar traffic. It also suits a corner where a driver on the smaller street, once stopped, can't see far enough to enter safely.

For a new or changed intersection of two Collector or Arterial streets, the Commonway System starts from a [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" />. An all-way stop can hold the place until one is built, a use the federal manual names.<Citation index={1} />

### Leaving a working one alone

Changing an all-way stop to a mini-roundabout is not a proven safety gain. At 10 sites studied for North Carolina's transportation department, there were more than three times as many crashes as expected, and about 74% more fatal and injury crashes.<Citation index={13} /> So an existing all-way stop that works well stays, unless the site gives a reason to change it, such as delay or a crash pattern.

### What the crash studies show

**Compared with a two-way stop, fewer vehicle crashes.** At 53 North Carolina intersections changed from two-way to all-way stops, total crashes fell 68% and injury crashes 77%.<Citation index={14} /> That report says nothing about people walking or biking.

**For people walking, the evidence is thin.** A study of 48 changed intersections in Washington, DC, found a rise in one type of crash, a vehicle going straight and hitting someone on foot. The counts were small: 3 such crashes in the three years before and 11 in the three years after. The author suggests more people may have chosen to cross there. The change in all pedestrian crashes together was not statistically clear.<Citation index={15} />

### People biking

A full stop at every corner wears on a rider. The Commonway System supports state laws that let people biking treat a stop sign as a yield. In a 2024 federal study, areas whose states passed these laws had bike crash rates about 1 to 8% lower than comparison areas.<Citation index={16} /> That is a link, not proof that the laws caused it.

## Related patterns

<div class="cw-links">

- [Stop / Yield (Two-Way)](/patterns/intersections/stop-yield/) <IdPill id="INT-SYD-05" /> (the lighter choice, where one street clearly carries more)
- [Roundabout (Single / Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the default where two Collector or Arterial streets meet)
- [Neighborhood Traffic Circle / Mini-Roundabout](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/) <IdPill id="ELM-NTC-46" /> (a slower corner for small streets)
- [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> (the last resort, with written reasons)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2B.06 (control types and the ban on speed control), Sections 2B.12 to 2B.17 (all-way stop warrants) and Section 3B.19 (stop lines).](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Bike Boulevards."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/bikeways-on-low-speed-low-volume-streets/bike-boulevards/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Intersections of Major and Minor Streets."](https://nacto.org/publication/urban-street-design-guide/intersections/intersections-of-major-and-minor-streets/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Portland Bureau of Transportation, stop sign overview: criteria for two-way and all-way stops, and "Reduction of speeding."](https://www.portland.gov/transportation/traffic-operations/stop-sign-overview)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [Netherlands, *Uitvoeringsvoorschriften BABW inzake verkeerstekens*, Staatscourant 1997, 239, sign B7 (stop).](https://zoek.officielebekendmakingen.nl/stcrt-1997-239-p16-SC11635.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), Section 3.2, intersections. Published by the city of Amersfoort.](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Stop Controls."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/stop-controls/)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Neighborhood Traffic Operations: Frequently Asked Questions*, "Can we install stop signs to slow traffic?"](https://www.seattle.gov/documents/departments/sdot/nto/neighborhoodtrafficoperationsfaq.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R302.5.2.1, "Crosswalk with Yield or Stop Control Devices."](https://www.access-board.gov/prowag/complete.html)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, Table 13, note on protected crossings.](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [Washington State, RCW 46.61.190, vehicle entering a stop or yield intersection.](https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.190)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [District Department of Transportation (Washington, DC), *Bicycle Facility Design Guide*, Version 2 (2020), Section 4.1.1.3.](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [North Carolina DOT, mini-roundabout crash study, RP2020-32 (2021): 10 all-way stops changed to mini-roundabouts, crash factors 3.25 (total) and 1.74 (fatal and injury).](https://connect.ncdot.gov/projects/research/RNAProjDocs/RP2020-32_Final%20Report.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Carrie L. Simpson and Joseph E. Hummer, "Evaluation of the Conversion from Two-Way Stop Sign Control to All-Way Stop Sign Control at 53 Locations in North Carolina."](https://connect.ncdot.gov/resources/safety/Safety%20Evaluation%20Projects/Four-Way%20Final%20Report.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [Zuxuan Deng, dissertation, University of Maryland (2019), Chapter 1, all-way stop conversions in Washington, DC.](https://api.drum.lib.umd.edu/server/api/core/bitstreams/f4e4cb4b-b6b4-4392-a3b0-ba96a0e6ae1b/content)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [National Highway Traffic Safety Administration, *Bicyclist Stop-as-Yield Law Analysis*, DOT HS 813 641 (December 2024).](https://www.pedbikeinfo.org/downloads/dot_78925_DS1.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21 (September 2023 text), Table 4.6 (curb radii).](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
18. <span id="ref-18"></span><EvidenceChip tier="legal" /> [Washington State, RCW 46.61.570, places where stopping and parking are prohibited.](https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.570)
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> City of Minneapolis, *Street Design Guide* (city guide): ["Parking and intersection visibility"](https://sdg.minneapolismn.gov/design-guidance-intersections-parking-and-intersection-visibility.html), ["Curb return radii"](https://sdg.minneapolismn.gov/design-guidance-intersections-curb-return-radii.html), ["Marked crosswalks"](https://sdg.minneapolismn.gov/design-guidance-intersections-pedestrian-crossings-marked-crosswalks.html), ["Advanced stop bars"](https://sdg.minneapolismn.gov/design-guidance-intersections-pedestrian-crossings-advanced-stop-bars.html).
20. <span id="ref-20"></span><EvidenceChip tier="legal" /> [AASHTO, *A Policy on Geometric Design of Highways and Streets* ("Green Book"), Collector lane width range, as summarized in Washington State DOT's own AASHTO-comparison reference.](https://wsdot.wa.gov/publications/fulltext/ProjectDev/ProjectSummary/Compare_AASHTO-08.pdf)
21. <span id="ref-21"></span><EvidenceChip tier="legal" /> [U.S. Access Board, PROWAG (final guidelines, 2023), Section R302.2, "Continuous Clear Width."](https://www.access-board.gov/prowag/complete.html)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [NACTO, "Lane Width," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
23. <span id="ref-23"></span><EvidenceChip tier="legal" /> [FHWA, *Separated Bike Lane Planning and Design Guide*.](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/separated_bikelane_pdg/page00.cfm)
