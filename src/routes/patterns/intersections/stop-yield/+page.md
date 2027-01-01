---
title: Stop / Yield (Two-Way)
description: An intersection where the smaller street stops or yields and the bigger street keeps moving.
patternId: INT-SYD-05
status: situational
date: 2026-08-29
image: /patterns/int-syd-05-stop-yield.png
llms: An intersection where the smaller street stops or yields and the bigger street keeps moving. Federal guidance considers a yield sign only below 1,800 people and vehicles entering a day, with good sight lines and one lane on each approach.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-syd-05'

  const guidanceRows = [
    {
      label: 'Where a stop sign fits',
      cells: [
        { summary: 'A small street meeting a bigger one; the minimum where two Local streets meet.', content: ['A small street meeting a bigger one. Where two Local streets meet, two-way stop signs that alternate from corner to corner are the minimum. A mini-roundabout or raised intersection is the normal choice: see ', { href: '/patterns/local-streets/default/', label: 'Default (Standard Local Street)' }, '.'] },
        { summary: 'Blocked views, crashes, or a lower-class road meeting a higher one.', content: ['One or more of these: a view so restricted that drivers have to stop to see; a lower-class road meeting a higher-class one; 3 or more preventable crashes in 12 months, or in 36 months 6 or more at four legs and 5 or more at three; or an all-way stop that is no longer needed.', { cite: 1 }] },
        { summary: 'On bikeways, face the stop at the cross street.', content: ['On bikeways, turn the signs so the bikeway keeps moving and the cross street stops.', { cite: 2 }] },
        { summary: 'City example: a smaller road meeting a main one, or 3 crashes in 3 years.', content: ['City rule, Portland: where a less important road meets a main road and drivers can\'t be expected to yield on their own, or after 3 or more preventable crashes in three years. Signs should be placed so that as few vehicles as possible have to stop.', { cite: 3 }] },
        { summary: 'Only where most drivers already stop.', content: ['A stop sign is used only where most drivers already stop on their own before entering.', { cite: 4 }, ' That is the 1997 rule; the current text was not read.'] },
      ],
    },
    {
      label: 'Where a yield sign fits',
      cells: [
        { summary: 'Only where every federal condition is met.', content: ['Only where every federal condition is met. If one isn\'t, use a stop sign.'] },
        { summary: 'Under 1,800 a day, clear views, single lanes.', content: ['All of these: enough sight distance; one lane on each approach and no turn lanes; fewer than 1,800 people and vehicles entering a day, or 140 in the busiest hour; streets that meet at 75 to 90 degrees; two local streets, or a local and a collector; and a crash record that fits the change.', { cite: 1 }] },
        { summary: 'One way to take stops off a bikeway.', content: ['On bikeways, yield control is one way to replace a stop.', { cite: 2 }] },
        { summary: 'City example: consider it where a full stop isn\'t always needed.', content: ['City rule, Portland: consider a less restrictive sign, such as a yield sign, where a full stop isn\'t needed at all times.', { cite: 3 }] },
        { summary: 'Where a side street meets a 30 km/h main street, with conditions.', content: ['One of the forms in the 2023 guide for where a local street meets a 30 km/h (19 mph) main street: yield signs with triangle markings on the side street. The guide says national sign rules allowed that only where there is a separate bike path or bus lane, or a main bike route. Another form is to build the side street like a driveway.', { cite: 5 }] },
      ],
    },
    {
      label: 'Which street stops',
      cells: [
        { summary: 'The smaller street, or the one crossing a main bike route.', content: ['The street with less traffic. On main bike routes, the cross street, where a check of the corner shows that is safe. On a ', { href: '/patterns/local-streets/bicycle-boulevard/', label: 'Bicycle Boulevard' }, ', always the cross streets.'] },
        { summary: 'The lower class, volume or speed; ties favor walking routes.', content: ['The road with the lower class, traffic or speed limit, or the one that crosses a road with priority for walking, biking or transit. Where the two are alike, factors include the direction that conflicts most with walking and school routes.', { cite: 1 }] },
        { summary: 'The street crossing the bikeway.', content: ['The street crossing the bikeway.', { cite: 2 }] },
        { summary: 'City example: usually the street with less traffic.', content: ['City rule, Portland: in most cases, the street with less traffic. Where the two are alike, considerations include walking and school routes.', { cite: 3 }] },
        { summary: 'The local street, not the 30 km/h main street.', content: ['The local street gives way to the 30 km/h main street. Where two local streets meet, neither has priority, and drivers yield to the right.', { cite: 5 }] },
      ],
    },
    {
      label: 'Clear views',
      cells: [
        { summary: 'Slow the traffic first, then clear the corner.', content: ['Slow the traffic first, then keep parked cars and tall plants away from the corner. The distances are on ', { href: '/patterns/elements/curb-extension/', label: 'Curb Extension' }, '.'] },
        { summary: 'State example, New York: 130 and 240 ft at 25 mph.', content: ['Sight distance must be enough for a yield sign, but the federal manual gives no figure.', { cite: 1 }, ' State example, New York, for a car crossing from a yield sign: 130 ft up the side street and 240 ft along the main street, both at 25 mph.', { cite: 6 }] },
        { summary: 'No parking within 20 to 25 ft of the corner.', content: ['No parking within 20 to 25 ft of the intersection. Lower the speed rather than widen or clear the corner.', { cite: 7 }] },
        { summary: 'City example: a blocked view is a reason to stop.', content: ['City rule, Portland: a restricted view can call for a stop sign.', { cite: 3 }] },
        { summary: 'Not specified.', content: ['Not specified in the two documents read.', { cite: 4 }, { cite: 5 }] },
      ],
    },
    {
      label: 'Walking across',
      cells: [
        { summary: 'The street that doesn\'t stop gets a safe crossing.', content: ['The crossing of the street that doesn\'t stop has to be safe on its own, by lanes, speed and traffic: see ', { href: '/patterns/intersections/midblock-crossing/', label: 'Midblock Crossing' }, '. Where a Local street meets a Collector, the sidewalk crosses the side street on a ', { href: '/patterns/intersections/continuous-sidewalk/', label: 'continuous sidewalk' }, ' or a raised crossing.'] },
        { summary: 'Crosswalk side slope 2.1% at the sign, 5% where traffic doesn\'t stop.', content: ['The accessible path in a crosswalk slopes sideways no more than 2.1% where drivers stop or yield, and 5% where they don\'t.', { cite: 8 }] },
        { summary: 'Raised side street crossing; islands at least 6 ft.', content: ['Across the side street: curb extensions, a raised crossing and tight corners. Don\'t bar people from crossing the bigger street because it misses a signal warrant.', { cite: 9 }, ' Crossing islands at least 6 ft wide, 10 ft where possible.', { cite: 10 }] },
        { summary: 'City example: walking routes help decide which street stops.', content: ['City rule, Portland: where the two streets are alike, consider stopping the one that conflicts most with walking and school routes.', { cite: 3 }] },
        { summary: 'Raised or marked intersection area.', content: ['Where the side street yields to a 30 km/h main street, the intersection is raised, or paved in a different surface or color.', { cite: 5 }] },
      ],
    },
  ]
</script>

An intersection where the smaller street stops or yields and the bigger street keeps moving.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" />

Urban is an edge case. Core is an unlikely pairing. Federal guidance decides by traffic, road class, crashes and sight lines, not density.

</div>

## Layered guidance across sources

The Commonway System column is the answer. The others show the sources behind it. Portland's rules fill the Complete Streets column, labeled as a city's.

<GuidanceTable rows={guidanceRows} caption="Two-way stop and yield guidance by source, from the Commonway System answer through federal and state rules, NACTO, Portland's city rules, and Dutch practice" />

## Design notes

### Stop and yield are different controls

At a stop sign, everyone on the smaller street stops. At a yield sign, drivers slow down and stop only when someone is coming. Federal guidance favors the least restrictive control that works, in this order: no signs, yield, stop on the smaller street, stop on every street.<Citation index={1} />

Neither sign may be used to slow traffic.<Citation index={1} /> Speed is a job for the street itself: see [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" />.

### Where it fits

- **A Local street meeting a Collector.** The sidewalk along the Collector carries on across the side street, on a [continuous sidewalk](/patterns/intersections/continuous-sidewalk/) <IdPill id="INT-CSJ-06" /> or a raised crossing.
- **Two Local streets.** Two-way stop signs, alternating from corner to corner so no street becomes a fast through route, are the minimum. Crosswalks are painted only across the street that stops. A mini-roundabout or a raised intersection does more.
- **Two Collector or Arterial streets.** Start from a [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> instead.

### The hard part is crossing the bigger street

The signs help people crossing the smaller street. On the bigger street nobody has to stop for a sign, so people walking and biking wait for a gap or for a driver to yield. Someone who is blind has to judge both by ear. That crossing needs its own treatment, such as a [refuge island](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> or a [curb extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" />.

### What the crash studies show

- **Stop signs or none.** At residential intersections in British Columbia, adding alternating two-way stops where there had been no signs cut crashes by about half (51.1%).<Citation index={11} /> On quiet rural Iowa roads, below about 150 vehicles entering a day, a stop sign made no measurable difference.<Citation index={12} />
- **Stop or yield.** Unsettled. The one study found, from 1989, showed crashes more than doubling after stop signs became yield signs, with an error range so wide that the true effect could be close to none.<Citation index={13} />
- **A mini-roundabout instead.** At 15 sites in several states that had stop signs on one or two approaches, a mini-roundabout cut fatal and injury crashes by 59%.<Citation index={14} />

No US study comparing stop and yield signs for people walking or biking was found.

## Related patterns

<div class="cw-links">

- [All-Way Stop](/patterns/intersections/all-way-stop/) <IdPill id="INT-AWS-04" /> (the next step up, where both streets carry similar traffic)
- [Uncontrolled](/patterns/intersections/uncontrolled/) <IdPill id="INT-UNC-07" /> (no signs at all, for the quietest corners)
- [Continuous Sidewalk / Raised Junction](/patterns/intersections/continuous-sidewalk/) <IdPill id="INT-CSJ-06" /> (how the sidewalk crosses a quiet side street)
- [Neighborhood Traffic Circle / Mini-Roundabout](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/) <IdPill id="ELM-NTC-46" /> (a slower corner for two Local streets)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 2B.06 (general considerations), 2B.07 (choosing the minor road), 2B.10 (yield control) and 2B.11 (minor road stop control).](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Stop Controls."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/stop-controls/)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [City of Portland, Oregon, TRN-2.01, "Traffic Control Devices," Exhibit 1, "STOP Sign Applications."](https://www.portland.gov/policies/transportation/traffic/trn-201-traffic-control-devices)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Netherlands, *Uitvoeringsvoorschriften BABW inzake verkeerstekens*, Staatscourant 1997, 239, sign B7 (stop).](https://zoek.officielebekendmakingen.nl/stcrt-1997-239-p16-SC11635.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), characteristic 6 and Section 3.2, intersections. Published by the city of Amersfoort.](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [New York State DOT, *Highway Design Manual*, Appendix 5C, Tables 5C-5 and 5C-6, from AASHTO's 2011 Green Book.](https://dot.ny.gov/document/appendix-5c-intersection-sight-distance-charts-pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Visibility / Sight Distance."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/visibility-sight-distance/)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R302.5.2, cross slope within a crosswalk.](https://www.access-board.gov/prowag/complete.html)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Intersections of Major and Minor Streets."](https://nacto.org/publication/urban-street-design-guide/intersections/intersections-of-major-and-minor-streets/)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Design Tools for Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/design-tools/)
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [Karim El-Basyouny and Tarek Sayed, "A Full Bayes Approach to Before-After Safety Evaluation with Matched Comparison" (2010), CMF Clearinghouse study 173.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=173) Only the abstract was read.
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [Reginald Souleyrette and others, *Guidelines for Removal of Traffic Control Devices in Rural Areas*, Iowa State University (October 2005).](https://publications.iowa.gov/3629/1/signs_removal.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, countermeasure 309, "Convert stop control to yield control" (crash factor 2.27, adjusted standard error 1.26), from McGee and Blankenship, NCHRP Report 320 (1989).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=309) The original study was not read.
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [North Carolina DOT, mini-roundabout crash study, RP2020-32 (2021): crash factor 0.41 for fatal and injury crashes, 0.83 for all crashes.](https://connect.ncdot.gov/projects/research/RNAProjDocs/RP2020-32_Final%20Report.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21 (September 2023 text), Table 4.3 and Table 4.6 (curb radii).](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="legal" /> [Washington State, RCW 46.61.570, places where stopping and parking are prohibited.](https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.570)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> City of Minneapolis, *Street Design Guide* (city guide): ["Parking and intersection visibility"](https://sdg.minneapolismn.gov/design-guidance-intersections-parking-and-intersection-visibility.html), ["Curb return radii"](https://sdg.minneapolismn.gov/design-guidance-intersections-curb-return-radii.html), ["Advanced stop bars"](https://sdg.minneapolismn.gov/design-guidance-intersections-pedestrian-crossings-advanced-stop-bars.html). [Its residential street widths](https://sdg.minneapolismn.gov/street-types-urban-neighborhood.html) are Figure 2.3.1.
18. <span id="ref-18"></span><EvidenceChip tier="legal" /> [Gemeente Maastricht, *Handboek Openbare Ruimte* (adopted July 2021), cycle track and sidewalk widths (in Dutch).](https://repository.officiele-overheidspublicaties.nl/CVDR/CVDR661220/1/html/CVDR661220_1.html)
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF page 120 (residential street profile), in Dutch.](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Neighborhood Street."](https://nacto.org/publication/urban-street-design-guide/streets/neighborhood-street/)
