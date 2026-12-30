---
title: Continuous Sidewalk / Raised Junction
description: A side street crossing where the sidewalk carries on at its own level and drivers climb a short ramp to cross it, the default where a quiet Local street meets a Collector.
patternId: INT-CSJ-06
status: recommended
date: 2026-08-29
image: /patterns/int-csj-06-continuous-sidewalk-raised-junction.png
llms: A side street crossing where the sidewalk carries on at its own level and drivers climb a short ramp to cross it. The Commonway System's default where a quiet Local street (about 1,000 vehicles a day or fewer, one lane each way at most, 20 mph or less) meets a Collector. Busier side streets get a raised crossing that still looks like road. Both get tactile warning strips.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-csj-06'

  const guidanceRows = [
    {
      label: 'Where it fits',
      cells: [
        { summary: 'A quiet, narrow, slow Local street meeting a Collector.', content: ['Where a Local street meets a Collector, if the side street carries about 1,000 vehicles a day or fewer, has no more than one lane each way and runs at 20 mph or less. Otherwise, a raised crossing that still looks like road.'] },
        { summary: 'Not specified. State example covers raised crosswalks.', content: ['Nothing on a continuous sidewalk across a public street was found. State example, Washington, for a raised crosswalk: roads of 35 mph or less and three lanes or fewer.', { cite: 1 }] },
        { summary: 'Raised crossing where a minor street meets a major one.', content: ['Mark the start of the minor street with curb extensions, a raised crossing and tight corners.', { cite: 2 }] },
        { summary: 'City example: under 60 vehicles an hour.', content: ['City guide, Edinburgh: about 60 vehicles an hour or fewer on average and 120 at the peak, on a small street where many people walk. Above that, a raised crossing. Best where both streets are 20 mph.', { cite: 3 }] },
        { summary: 'Where a local street meets a 30 km/h main street.', content: ['One of the standard forms where a local street meets a 30 km/h (19 mph) main street. The sidewalk carries on over the side street.', { cite: 4 }] },
      ],
    },
    {
      label: 'Ramp for drivers',
      cells: [
        { summary: 'Short and steep, unless buses use it.', content: ['Short and steep, so drivers slow to about walking pace. On bus and main fire routes, a long flat table instead: see ', { href: '/patterns/elements/vertical-speed-control/', label: 'Vertical Speed Control' }, '.'] },
        { summary: 'State example, raised crosswalk: 4% to 8.3%.', content: ['State example, Washington, for a raised crosswalk: ramps at least 6 ft long, sloped 4% to 8.3%.', { cite: 1 }] },
        { summary: '7% to 8%.', content: ['Ramps of 7% to 8% on raised crossings.', { cite: 5 }] },
        { summary: 'City example: about 1 in 5; gentler for buses.', content: ['City guide, Edinburgh: about 1 in 5 (20%) where it can be done without vehicles scraping. About 5.5% where buses turn.', { cite: 3 }] },
        { summary: 'City example: sloped edge blocks 35 in deep.', content: ['City guide, Amsterdam: precast sloped entrance blocks 900 mm (35 in) deep, set in line with the curb.', { cite: 6 }] },
      ],
    },
    {
      label: 'Width of the opening',
      cells: [
        { summary: 'As narrow as the usual vehicles allow.', content: ['As narrow as the usual vehicles allow, with tight corners. Corner sizes are on ', { href: '/patterns/elements/curb/', label: 'Curb' }, '.'] },
        { summary: 'Not specified.', content: ['Not specified for this form.', { cite: 1 }] },
        { summary: 'Tight corners.', content: ['Tight corners and curb extensions, without a width.', { cite: 2 }] },
        { summary: 'City example: 15 to 21 ft two-way, 11.5 ft one-way.', content: ['City guide, Edinburgh: 4.5 m (14.8 ft) at least and 6.5 m (21.3 ft) at most for two-way traffic; 3.5 m (11.5 ft) at least for one-way.', { cite: 3 }] },
        { summary: 'Not specified.', content: ['Not specified in the guide read.', { cite: 4 }] },
      ],
    },
    {
      label: 'Who goes first',
      cells: [
        { summary: 'People on the sidewalk and bike lane, backed by signs or markings.', content: ['People walking and biking along the main street. Yield signs or markings that match state law back this up.'] },
        { summary: 'Clear for driveways; not clear for side streets.', content: ['State example, Washington: a driver coming out of an alley, driveway or building stops before the sidewalk and yields to people walking.', { cite: 7 }, ' That law does not name a public side street built this way.'] },
        { summary: 'Raised bike lane crosses with priority.', content: ['Carry a raised bike lane across the minor street with priority.', { cite: 2 }] },
        { summary: 'City example: turning drivers give way.', content: ['City guide, Edinburgh: under the UK Highway Code, turning drivers and riders should give way to people crossing or waiting to cross. Yield markings may be left out on very quiet streets.', { cite: 3 }] },
        { summary: 'Everyone on the main street, by law.', content: ['Entering or leaving a street built as an exit is a "special maneuver": the driver lets all other traffic go first.', { cite: 8 }] },
      ],
    },
    {
      label: 'Warning for blind people',
      cells: [
        { summary: 'Tactile strips at both edges, always.', content: ['Tactile warning strips at both edges of the part drivers cross, always. The size is on ', { href: '/patterns/elements/detectable-warning-surface/', label: 'Detectable Warning Surface' }, '.'] },
        { summary: 'State example: at each end of a raised crosswalk.', content: ['State example, Washington: warning strips at each end of a raised crosswalk.', { cite: 1 }, ' Federal guidelines ask for them at a driveway only where it has a yield sign, stop sign or signal.', { cite: 9 }] },
        { summary: 'Always, at raised intersections.', content: ['Curb ramps and warning strips are always required at raised intersections.', { cite: 10 }] },
        { summary: 'City example: yes, except on the quietest.', content: ['City guide, Edinburgh: assume tactile paving. It may be left out under 20 vehicles an hour where the opening is under 5 m (16 ft) wide.', { cite: 3 }] },
        { summary: 'Not researched.', content: [{ note: 'Open gap: no Dutch source on warning strips at this kind of crossing was found.' }] },
      ],
    },
    {
      label: 'Bike lane beside the sidewalk',
      cells: [
        { summary: 'Crosses with the sidewalk, set back 6.5 to 16.5 ft.', content: ['A one-way bike lane crosses at its own raised level beside the sidewalk, 6.5 to 16.5 ft back from the car lanes.'] },
        { summary: 'Not specified.', content: ['Not specified for this form.', { cite: 1 }] },
        { summary: 'Carried across, raised.', content: ['Carried across the minor street at its raised level.', { cite: 2 }] },
        { summary: 'City example: covered in separate sheets.', content: ['City guide, Edinburgh: the sheet read leaves bike lanes to separate sheets, which were not read.', { cite: 3 }] },
        { summary: 'Set back 2 to 5 m did best.', content: ['In a study of 540 Dutch intersections, bike paths set back 2 to 5 m (6.6 to 16.4 ft) went with about 45% fewer bike crashes.', { cite: 11 }] },
      ],
    },
  ]
</script>

A side street crossing where the sidewalk carries on at its own level and drivers climb a short ramp to cross it. The ground itself shows who goes first.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case, because a network of dead ends gives it fewer places to apply. Undeveloped and Rural are unlikely pairings.

</div>

## Layered guidance across sources

The Commonway System column is the answer. The others show the sources behind it. Edinburgh's street design guide fills the Complete Streets column, labeled as a city's.

<GuidanceTable rows={guidanceRows} caption="Continuous sidewalk guidance by source, from the Commonway System answer through federal and state rules, NACTO, Edinburgh's city guide, and Dutch practice" />

## Design notes

### Two forms

- **Continuous sidewalk.** The sidewalk keeps its own surface, color and level, so the crossing reads as sidewalk that cars sometimes drive over.
- **Raised crossing or raised junction.** The road is lifted to sidewalk level but still looks like road.

A review by the British walking charity Living Streets found the term "continuous footway" used for very different designs, most of which don't give people walking a high level of priority.<Citation index={12} />

### Choosing between them

A continuous sidewalk needs a side street that is quiet, narrow and slow: about 1,000 vehicles a day or fewer, at most one lane each way, and 20 mph or less. The 1,000 is the Commonway System's own number. A busier, wider or faster side street gets a raised crossing that still looks like road. Both get tactile warning strips.

It works less well where a main bike route runs along the side street, because riders there have to climb the ramp and yield. Dutch guidance advises against it in that case, according to Living Streets.<Citation index={12} />

### The bike lane

A one-way bike lane shares the sidewalk's priority. It crosses at its own raised level, with yield signs or markings for drivers that match state law.

This is for one-way lanes only. In the Dutch study, two-way paths with priority went with about 75% more crashes.<Citation index={11} /> The gain for riders is also less certain than for walkers: in Copenhagen, bike and moped crashes fell 12%, too small a change to rule out chance.<Citation index={13} />

### Do drivers yield?

Mostly, but the design alone doesn't guarantee it. Living Streets' review reports two British studies, which were not read directly:<Citation index={14} />

- At seven London junctions, 78% of drivers slowed or stopped for people already on the crossing, but only 17% for people about to step onto it.
- At ten sites in England and Scotland, 8.7% of people who met a vehicle were forced to give way. By site, that ran from none to 37%.

### Blind and low-vision people

A curb tells someone who is blind that a road is starting. This design removes it. The Royal National Institute of Blind People has said it is "really concerned" that nothing marks the change underfoot.<Citation index={14} /> That is why the warning strips always stay, even on the quietest side street. In the US the case for them is stronger still, because the driver's duty to yield is less clear in law than in the Netherlands.

### What the crash studies show

The best study found covers 76 Copenhagen junctions rebuilt this way between 1984 and 1998. Pedestrian crashes fell by about half (54%): 10 happened where 22 were expected. Crashes of all kinds fell 5%, which may be chance, and crashes between motor vehicles rose 11%, also within chance.<Citation index={13} />

No Dutch before-and-after study of people walking was found, and no US one.

## Related patterns

<div class="cw-links">

- [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (the quiet side street this pattern crosses)
- [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" /> (the main street it runs along)
- [Driveway / Curb Cut](/patterns/intersections/driveway-curb-cut/) <IdPill id="INT-DCC-09" /> (the same idea at a private entrance)
- [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> (the raised crossing, for busier side streets)
- [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" /> (the tactile strips)
- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> (the lane that crosses beside the sidewalk)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01.24 (November 2026), Section 1510.10(7), "Raised Crosswalks."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Intersections of Major and Minor Streets."](https://nacto.org/publication/urban-street-design-guide/intersections/intersections-of-major-and-minor-streets/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Edinburgh, *Street Design Guidance*, Factsheet G7, "Priority Junctions," Version 1.1 (2019), PDF pages 5 to 9.](https://www.edinburgh.gov.uk/downloads/file/24969/g7---priority-junctions)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), Section 3.2 and Figure 5. Published by the city of Amersfoort.](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Vehicle Speed and Volume Management."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/vehicle-speed-and-volume-management/)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [City of Amsterdam, *Puccinimethode, Handboek Rood* (2024), PDF page 181, materials 43a to 43c.](https://openresearch.amsterdam/image/2024/5/7/puccinimethode_handboek_rood_i.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Washington State, RCW 46.61.365, "Emerging from alley, driveway, or building."](https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.365)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Netherlands, *Reglement verkeersregels en verkeerstekens 1990* (RVV), Article 54.](https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0004825/2026-07-01_0/xml/BWBR0004825_2026-07-01_0.xml)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R205.7, "Driveways."](https://www.access-board.gov/prowag/complete.html)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Raised Intersections."](https://nacto.org/publication/urban-street-design-guide/intersections/raised-intersections/)
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [J. P. Schepers and others, "Road Factors and Bicycle-Motor Vehicle Crashes at Unsignalized Priority Intersections," *Accident Analysis and Prevention* 43 (2011), CMF Clearinghouse study 259.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=259) Only the abstract and the listed crash factors were read.
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [Living Streets, *Inclusive Design at Continuous Footways*, main report (2023).](https://reports.livingstreets.org.uk/inclusivedesign/CF_MainReport/report.html)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [Søren Underlien Jensen, *Effekter af overkørsler og blå cykelfelter*, Trafitec (2006), pages 3 and 10 to 15.](https://trafitec.dk/wp-content/uploads/2024/02/Effekter-af-overkoersler-og-blaa-cykelfelter.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Living Streets, *Literature Review: Inclusive Design at Continuous Footways* (2023), PDF pages 30, 32, 33, 52 and 53.](https://www.livingstreets.org.uk/media/gmvoc5yb/ls_inclusivedesign_continuousfooways_litreview.pdf) It summarizes Steer Davies Gleave (2018), Flower, Ricci and Parkin (2020) and an RNIB article (2018). The originals were not read.
15. <span id="ref-15"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2B.11, minor road stop control.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21 (September 2023 text), Table 4.3 and Table 4.6 (curb radii).](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [Washington State, RCW 46.61.570, places where stopping and parking are prohibited.](https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.570)
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> City of Minneapolis, *Street Design Guide* (city guide): ["Raised pedestrian and bicycle crossings"](https://sdg.minneapolismn.gov/design-guidance-intersections-pedestrian-crossings-raised-pedestrian-and-bicycle-crossings.html), ["Parking and intersection visibility"](https://sdg.minneapolismn.gov/design-guidance-intersections-parking-and-intersection-visibility.html).
19. <span id="ref-19"></span><EvidenceChip tier="legal" /> [AASHTO, *A Policy on Geometric Design of Highways and Streets* ("Green Book"), Collector lane width range, as summarized in Washington State DOT's own AASHTO-comparison reference.](https://wsdot.wa.gov/publications/fulltext/ProjectDev/ProjectSummary/Compare_AASHTO-08.pdf)
20. <span id="ref-20"></span><EvidenceChip tier="legal" /> [U.S. Access Board, PROWAG (final guidelines, 2023), Section R302.2, "Continuous Clear Width."](https://www.access-board.gov/prowag/complete.html)
21. <span id="ref-21"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Neighborhood Street."](https://nacto.org/publication/urban-street-design-guide/streets/neighborhood-street/)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [NACTO, "Lane Width," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Urban Neighborhood," Figure 2.3.1 (city guide).](https://sdg.minneapolismn.gov/street-types-urban-neighborhood.html)
24. <span id="ref-24"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF pages 47 (emergency routes), 119 (sidewalk width, Leidsche Rijn) and 120 (residential street profile), in Dutch.](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
25. <span id="ref-25"></span><EvidenceChip tier="legal" /> [Gemeente Maastricht, *Handboek Openbare Ruimte* (adopted July 2021), cycle track and sidewalk widths (in Dutch).](https://repository.officiele-overheidspublicaties.nl/CVDR/CVDR661220/1/html/CVDR661220_1.html)
