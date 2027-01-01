---
title: Uncontrolled
description: An intersection with no signs or signals saying who goes first, used only at the quietest corners.
patternId: INT-UNC-07
status: situational
date: 2026-08-29
image: /patterns/int-unc-07-uncontrolled.png
llms: An intersection with no signs or signals saying who goes first, used only where about 150 or fewer vehicles a day enter the corner, sight lines are clear and there are no marked crosswalks.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-unc-07'

  const guidanceRows = [
    {
      label: 'Traffic limit',
      cells: [
        { summary: 'About 150 vehicles a day entering the corner.', content: ['About 150 or fewer vehicles a day entering from all streets together. Below that, a study of Iowa farm roads found no difference between a stop sign and no sign.', { cite: 1 }] },
        { summary: 'Under 1,000 a day, or 80 in the busiest hour.', content: ['Fewer than 1,000 people and vehicles entering a day, or 80 in the busiest hour. One factor that may be considered, not a requirement.', { cite: 2 }] },
        { summary: 'Not specified.', content: ['No number on the page read.', { cite: 3 }] },
        { summary: 'Not specified.', content: ['City rule read, Portland: no number.', { cite: 4 }] },
        { summary: 'No number.', content: ['No number in the guide read. Having no signs is the usual form where two 30 km/h (19 mph) local streets meet.', { cite: 5 }] },
      ],
    },
    {
      label: 'Which streets',
      cells: [
        { summary: 'Two quiet Local streets.', content: ['Two quiet Local streets, with no marked crosswalk and no marked bike lane. On other Local corners, use what ', { href: '/patterns/local-streets/default/', label: 'Default (Standard Local Street)' }, ' sets out.'] },
        { summary: 'Local streets or a local and a collector, single lanes.', content: ['Two local streets, or a local and a collector. One lane on each approach, no turn lanes, no marked crosswalks or bike lanes, no through highway or main road, and streets that meet at 75 to 90 degrees.', { cite: 2 }] },
        { summary: 'Minor corners, best with a traffic circle.', content: ['Names minor intersections without control as a good place for a small traffic circle.', { cite: 3 }] },
        { summary: 'City example: may be filled in with stop signs.', content: ['City rule, Portland: where most corners in an area of local streets already have stop signs, the remaining uncontrolled ones may be considered for them as part of an area-wide plan.', { cite: 4 }] },
        { summary: 'Where two 30 km/h local streets meet.', content: ['Local 30 km/h streets meeting each other. Where one meets a 30 km/h main street, the main street gets priority.', { cite: 5 }] },
      ],
    },
    {
      label: 'Who goes first',
      cells: [
        { summary: 'State law decides.', content: ['State traffic law decides. If local drivers don\'t follow it, the corner needs a stop sign or a slower design.'] },
        { summary: 'State example: the driver on the left yields.', content: ['State example, Washington: when two vehicles arrive at about the same time, the driver on the left yields to the one on the right.', { cite: 6 }] },
        { summary: 'Not specified.', content: ['Not specified on the page read.', { cite: 3 }] },
        { summary: 'City example: signs where the rule isn\'t followed.', content: ['City practice, Seattle: stop signs go in where crashes or other data show drivers aren\'t following the state rule.', { cite: 6 }] },
        { summary: 'Drivers coming from the right.', content: ['Drivers give way to drivers coming from the right. Trams go first, and anyone on an unpaved road yields to a paved one.', { cite: 7 }] },
      ],
    },
    {
      label: 'Clear views',
      cells: [
        { summary: 'Clear on every approach.', content: ['Clear on every approach, all year, crops and snow included. Corner distances for parking and plants are on ', { href: '/patterns/elements/curb-extension/', label: 'Curb Extension' }, '.'] },
        { summary: 'State example: 90 ft at 20 mph, 115 ft at 25.', content: ['Sight distance should be enough on every approach.', { cite: 2 }, ' State example, New York, measured back from the corner along each street: 90 ft at 20 mph, 115 ft at 25 mph and 140 ft at 30 mph, adjusted on grades steeper than 3%.', { cite: 8 }] },
        { summary: 'No parking within 20 to 25 ft of the corner.', content: ['No parking within 20 to 25 ft of the intersection, and lower speeds rather than wider or barer corners.', { cite: 9 }] },
        { summary: 'City example: a blocked view calls for a sign.', content: ['City rule, Portland: a restricted view can call for a stop sign.', { cite: 4 }] },
        { summary: 'Not specified.', content: ['Not specified in the guide read.', { cite: 5 }] },
      ],
    },
  ]
</script>

An intersection with no signs or signals saying who goes first. State traffic law decides instead, often by who arrived first or who is on the right.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" />

Suburban is an edge case. Compact, Urban, and Core are unlikely pairings. Traffic and sight lines decide, not density.

</div>

## Layered guidance across sources

The Commonway System column is the answer. The others show the sources behind it. Portland's and Seattle's rules fill the Complete Streets column, labeled as city examples.

<GuidanceTable rows={guidanceRows} caption="Uncontrolled intersection guidance by source, from the Commonway System answer through federal and state rules, NACTO, city examples, and Dutch practice" />

## Design notes

### Only the quietest corners

The Commonway System leaves a corner without signs only where all three of these are true:

- about 150 or fewer vehicles a day enter it
- sight lines are clear on every approach
- it has no marked crosswalks

The federal limit is much looser, under 1,000 people and vehicles a day.<Citation index={2} /> The lower number is the Commonway System's own rule, because the evidence for going without signs stops well short of 1,000.

### What the crash studies show

**On quiet farm roads, no difference.** Iowa State University studied 6,846 unpaved rural intersections, more than half with no signs. Below about 150 vehicles entering a day, corners with and without stop signs had about the same crash record. Above that, stop signs did better.<Citation index={1} />

**In neighborhoods, signs did better.** In British Columbia, adding two-way stop signs in an alternating pattern to residential corners that had none cut crashes by about half (51.1%).<Citation index={10} /> The summary read gives no traffic counts, so it can't show how quiet a corner has to be before the signs stop helping.

No study of people walking or biking at corners without signs was found. People who are blind get no stopped traffic to listen for.

### When a corner gets busier

Where two Local streets meet, the normal treatment is a mini-roundabout or a raised intersection, with two-way stop signs as the minimum. The full rule is on [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" />. A small [traffic circle](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/) <IdPill id="ELM-NTC-46" /> is a low-cost fix for an existing corner, off main fire routes.

Taking signs out is a separate step. Iowa's study closes with advice on the methods and legal questions to settle first.<Citation index={1} />

## Related patterns

<div class="cw-links">

- [Stop / Yield (Two-Way)](/patterns/intersections/stop-yield/) <IdPill id="INT-SYD-05" /> (the next step up, once a corner is too busy for this)
- [Neighborhood Traffic Circle / Mini-Roundabout](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/) <IdPill id="ELM-NTC-46" /> (a slower corner for two Local streets)
- [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (the full rule for where two Local streets meet)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Reginald Souleyrette and others, *Guidelines for Removal of Traffic Control Devices in Rural Areas*, Iowa State University (October 2005).](https://publications.iowa.gov/3629/1/signs_removal.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2B.09, "No Intersection Control."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Traffic Circle."](https://nacto.org/publication/urban-street-design-guide/intersections/traffic-circle/)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [City of Portland, Oregon, TRN-2.01, "Traffic Control Devices," Exhibit 1, "STOP Sign Applications."](https://www.portland.gov/policies/transportation/traffic/trn-201-traffic-control-devices)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), characteristic 6. Published by the city of Amersfoort.](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Neighborhood Traffic Operations: Frequently Asked Questions*, on right-of-way under state law and on stop signs.](https://www.seattle.gov/documents/departments/sdot/nto/neighborhoodtrafficoperationsfaq.pdf) The state law itself was not read.
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Netherlands, *Reglement verkeersregels en verkeerstekens 1990* (RVV), Article 15.](https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0004825/2026-07-01_0/xml/BWBR0004825_2026-07-01_0.xml)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [New York State DOT, *Highway Design Manual*, Appendix 5C, Table 5C-1, from AASHTO's 2011 Green Book.](https://dot.ny.gov/document/appendix-5c-intersection-sight-distance-charts-pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Visibility / Sight Distance."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/visibility-sight-distance/)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Karim El-Basyouny and Tarek Sayed, "A Full Bayes Approach to Before-After Safety Evaluation with Matched Comparison" (2010), CMF Clearinghouse study 173.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=173) Only the abstract was read.
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21 (September 2023 text), Table 4.3 and Table 4.6 (curb radii).](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [Washington State, RCW 46.61.570, places where stopping and parking are prohibited.](https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.570)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> City of Minneapolis, *Street Design Guide* (city guide): ["Parking and intersection visibility"](https://sdg.minneapolismn.gov/design-guidance-intersections-parking-and-intersection-visibility.html), ["Curb return radii"](https://sdg.minneapolismn.gov/design-guidance-intersections-curb-return-radii.html).
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Urban Neighborhood," Figure 2.3.1 (city guide).](https://sdg.minneapolismn.gov/street-types-urban-neighborhood.html)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF page 120 (residential street profile), in Dutch.](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Neighborhood Street."](https://nacto.org/publication/urban-street-design-guide/streets/neighborhood-street/)
