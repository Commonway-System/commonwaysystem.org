---
title: Default (Freeway)
description: "A divided highway for long trips between cities, reached only by ramps, with no intersections and no driveways."
patternId: FRE-DEF-01
ratings:
  - status: recommended
    where: between cities
  - status: situational
    where: in cities and built-up areas
date: 2026-08-29
image: /patterns/fre-def-01-default-freeway.png
llms: "A divided highway for long trips between cities, reached only by ramps, with no intersections and no driveways. Very much encouraged between cities and discouraged inside them."
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/fre-def-01'
</script>

A divided highway for long trips between cities, reached only by ramps, with no intersections and no driveways.<Citation index={1} /><Citation index={2} />

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="freeway" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" />

Compact and Urban are edge cases. Core is an unlikely pairing: a freeway through a city center is something to retrofit, not a design to aim for.

</div>

## Design notes

### Where to build, and where not to

Freeways are very much encouraged between cities, for long trips across the country. They are discouraged inside a city or any built-up area. This is the Commonway System's own position.

**Why between cities.** Freeways are the safest big roads for the driving they carry. In 2022, rural Interstates had 0.74 deaths per 100 million vehicle miles, against 2.04 on other main rural highways. In urban areas the figures were 0.63 and 1.85.<Citation index={3} /> Those rates count deaths on the freeway itself, not what it does to the streets around it.

**Why not inside them.** A freeway takes a wide strip of land, cuts streets in two, and sends fast traffic onto the streets at its ramps. It also moves people out. One study of US cities found that, from 1960 to 2000, each highway running into the center shifted 14 to 16% of the central city's working residents outward, and 4 to 6% of its jobs.<Citation index={4} />

### What the drawing shows

A drawing has to show widths, so the lanes, shoulders and medians in the Commonway System drawing are state highway figures.<Citation index={10} /> The Commonway System doesn't set them.

The median always has a barrier, at any width. This is the Commonway System's own rule. Washington State requires one on fully access-controlled highways posted 45 mph or more only where the median is 50 ft or narrower, and says to consider one on wider medians with a history of cross-median crashes.<Citation index={12} /> No crash study was read for the wider rule.

The clear grass comes from Washington's clear zone table: 38 ft from the lane edge, shoulder included, at 65 mph with more than 6,000 vehicles a day on a 6 to 1 downhill slope, and 28 ft at 55 mph.<Citation index={12} /> Through a built-up area, sound walls stand at least ten times as far apart as they are tall.<Citation index={14} />

The baseline drawing follows Florida, including its 36 ft clear zone.<Citation index={10} /><Citation index={11} /> The Complete Streets one repeats it, under the National Complete Streets Coalition's exception for roads where some users are barred.<Citation index={13} /> The Dutch one uses a 2007 national guideline.<Citation index={15} /> A 2019 edition exists and could not be read.

### Adding lanes

On major roads, added capacity typically brings 8 to 10 percent or more driving per 10 percent more capacity within 3 to 10 years, less at first, and less is known for local streets.<Citation index={5} /> Widening is the last option, after pricing, transit and a connected street network. See [Induced Demand](/guide/induced-demand/).

### Crossings

Every street, path and trail cut by a freeway needs a way across that is safe on foot and by bike. The goal is a walking and biking link about every 330 ft in built-up places. See [Grid](/patterns/network/grid/) for the spacing and [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) for the design.

Bikes are banned from some freeways and allowed on the shoulders of others.<Citation index={2} /> Either way, the shoulder is not a bike route.

### Ramp ends

The end of a ramp is where a freeway meets people on foot. It should look and work like a city street intersection: tight corners, slow turns and no slip lanes.<Citation index={6} /> In a city, teardrop roundabouts are the first choice. See [Grade-Separated Interchange](/patterns/intersections/grade-separated-interchange/).

### Noise and air

Being close matters. A review that pooled earlier measurements estimated that soot (black carbon) falls by about 32% within 100 m (about 330 ft) of the road and 59% within 300 m (about 985 ft).<Citation index={7} /> Long exposure to traffic pollution is linked with asthma, chest infections in children and earlier death.<Citation index={8} />

So keep homes, schools and playgrounds back from the road where there is a choice. A noise wall typically cuts sound by 5 to 10 decibels for the homes just behind it.<Citation index={9} /> Ten decibels sounds about half as loud.<Citation index={9} /> A lower speed or fewer lanes deals with the source.

### What this page leaves out

The Commonway System doesn't set lane widths, curves or ramp layouts for freeways. This publication is about streets, and that is its own choice of scope. State highway manuals cover them. The drawing above uses state highway figures.

## Related patterns

<div class="cw-links">

- [Expressway](/patterns/freeways/expressway/) <IdPill id="FRE-EXP-02" /> (the version that keeps some intersections)
- [Beltway / Ring Road](/patterns/freeways/beltway-ring-road/) <IdPill id="FRE-BLT-03" /> (a freeway that circles a city)
- [Freeway-scale Transit](/patterns/freeways/freeway-transit/) <IdPill id="FRE-FTR-04" /> (trains and buses along a freeway)
- [Grade-Separated Interchange](/patterns/intersections/grade-separated-interchange/) <IdPill id="INT-GSI-10" /> (where a freeway meets the street network)
- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (the busiest street the Commonway System designs for cities)
- [Freeway-to-Freeway Interchange](/patterns/intersections/freeway-to-freeway-interchange/) <IdPill id="INT-FFI-18" /> (where two freeways meet)
- [Wildlife Crossing](/patterns/intersections/wildlife-crossing/) <IdPill id="INT-WLX-19" /> (a way over or under for animals)

</div>

## Retrofitting a freeway inside a city

<div class="cw-links">

- [Freeway removal](/retrofits/network/freeway-removal/) <IdPill id="RFT-NET-05" /> (takes it out and puts back streets)
- [Freeway cap](/retrofits/network/freeway-cap/) <IdPill id="RFT-NET-04" /> (builds over a sunken freeway that stays)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, *Highway Functional Classification Concepts, Criteria and Procedures* (2023), Section 3.1.2.](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 1C.02, definition of a freeway, and Part 9, bikes on freeways.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Federal Highway Administration, *Highway Statistics 2022*, Table FI-30, death rates by type of road.](https://www.fhwa.dot.gov/policyinformation/statistics/2022/pdf/fi30.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Baum-Snow, "Urban Transport Expansions and Changes in the Spatial Structure of US Cities: Implications for Productivity and Welfare" (July 2019).](https://conference.nber.org/conf_papers/f134089/f134089.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Volker and Handy, "Increasing Highway Capacity Induces More Auto Travel," National Center for Sustainable Transportation, UC Davis (January 2023).](https://rosap.ntl.bts.gov/view/dot/67337/dot_67337_DS1.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Washington State Department of Transportation, *Design Manual*, Section 1510.13(2), pages 1510-51 and 1510-52.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Liu and others, "A Meta-Analysis of Selected Near-Road Air Pollutants Based on Concentration Decay Rates" (2019).](https://pmc.ncbi.nlm.nih.gov/articles/PMC6716115)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [Health Effects Institute, "Traffic Pollution and Your Health," key findings from its scientific review.](https://www.healtheffects.org/sites/default/files/traffic-review-factsheet.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, *Keeping the Noise Down: Highway Traffic Noise Barriers*, PDF pages 3 and 8.](https://www.fhwa.dot.gov/environment/noise/noise_barriers/design_construction/keepdown.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [Florida Department of Transportation, *Design Manual* (2026), Chapter 211, Limited Access Facilities, Sections 211.2 to 211.6 and Tables 211.3.1 and 211.4.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm211lafacilities.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [Florida Department of Transportation, *Design Manual* (2026), Chapter 215, Roadside Safety, Table 215.2.1, clear zone widths.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm215roadsidesafety.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual*, Chapter 1600 (November 2026), Exhibit 1600-3 and Section 1600.05, pages 1600-7 and 1600-23.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1600.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [National Complete Streets Coalition, *Complete Streets Policy Framework* (2018), PDF page 16, exceptions.](https://wordpress.smartgrowthamerica.org/wp-content/uploads/2018/02/Complete-Streets-Policy-Framework.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="legal" /> [California Department of Transportation, *Highway Design Manual*, Chapter 1100, Highway Traffic Noise Abatement (July 2020), Sections 1102.2 and 1102.3.](https://dot.ca.gov/-/media/dot-media/programs/design/documents/chp1100-a11y.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [Rijkswaterstaat, *Nieuwe Ontwerprichtlijn Autosnelwegen* (January 2007, in Dutch), Figure 4-3 and Tables 4-2, 7-19 and 7-20.](https://open.rijkswaterstaat.nl/publish/pages/127502/noa2007.pdf) A 2019 guideline replaces it and could not be read.
