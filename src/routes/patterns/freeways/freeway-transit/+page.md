---
title: Freeway-scale Transit (Commuter / Heavy Rail)
description: Rail that moves people at Freeway scale without the freeway, mainly commuter rail between a city and its outlying towns.
patternId: FRE-FTR-04
status: recommended
date: 2026-08-29
image: /patterns/fre-ftr-04-freeway-scale-transit.png
llms: Rail that moves people at Freeway scale without the freeway, mainly commuter rail between a city and its outlying towns. Commuter rail may keep the street-level crossings it has, but gets no new ones. Heavy rail, or metro, is always fully separated from streets and has its own page, Metro Line.
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/fre-ftr-04'
</script>

Rail that moves people at Freeway scale without the freeway, mainly commuter rail between a city and its outlying towns. Commuter rail may cross streets at street level; heavy rail, or metro, by definition doesn't.<Citation index={1} />

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="freeway" />

The Overview illustration is based on a [photo by Sound Transit Special Selection](https://commons.wikimedia.org/wiki/File:Passengers_boarding_Sounder_train_at_Auburn_Station_%289068007549%29.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Rural is an edge case. Undeveloped is an unlikely pairing.

</div>

## Design notes

The other Freeway patterns fit best between towns and fade as places get denser. This one is the reverse. It exists to bring large numbers of people into busy centers, so it fits better as density rises.

### Two kinds of rail

- **Heavy rail** is a subway or metro: frequent electric trains, high platforms, and tracks that no street, path or other train crosses.<Citation index={1} /> [Metro Line](/patterns/transit/metro-line/) <IdPill id="TRN-MET-01" /> covers it: how often trains run, branches, tunnels and cost.
- **Commuter rail** is the subject of this page. It links a central city with its outlying towns, often on ordinary railroad tracks.<Citation index={1} /> Stations are far apart. Southern California's operator suggests about five miles,<Citation index={2} /> and the Minneapolis–Saint Paul region averages seven or more.<Citation index={3} />

Light rail and bus rapid transit in the street belong to [Arterial Transit](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" />.

### What the drawing shows

The rail widths in the baseline and Commonway System drawings are one transit agency's criteria: 15 ft between track centers, 10 ft from a track center to the edge of the corridor, and side platforms 15 ft wide.<Citation index={11} /> Its manual could not be reopened for this drawing, so treat these figures as not rechecked. The Commonway System drawing adds planting, an underpass and, as a choice, a path at least 25 ft from the nearest track.

The Complete Streets drawing is a state and transit agency example, Seattle's I-90 bridge, not Coalition policy.<Citation index={12} /> The freeway median choice sets aside the 62 ft California asks for where transit is planned.<Citation index={13} /> The Dutch drawing is measured from a 1997 draft plan for a line beside a motorway.<Citation index={14} />

### Where it makes sense

Commuter rail suits trips too long for a metro, into a center where many people work. The Commonway System's own advice is to run trains all day in both directions, not only at rush hour.

Both kinds need many people living and working near the stations. A UC Berkeley study found that heavy rail needed about 45 residents per gross acre near its stations to rank among the most cost-effective quarter of US rail projects.<Citation index={4} /> [Transit Alignment Corridor](/patterns/corridors/transit-alignment-corridor/) <IdPill id="CDR-TAC-06" /> has more on density along a line.

### Crossing the tracks

In the Commonway System, heavy rail is always fully separated from streets. Not every US line is: three in Chicago have street-level crossings, as [Metro Line](/patterns/transit/metro-line/) <IdPill id="TRN-MET-01" /> notes. Commuter rail may keep the crossings it has, but gets no new ones. "No new crossings" is the Commonway System's own judgment. Federal track rules go only this far: they ban road crossings where trains run faster than 125 mph, and ask for federal approval of the barriers between 110 and 125.<Citation index={5} /><Citation index={6} />

Tracks without crossings can cut a town in two. So where people need a new way across, build a walking and biking link over or under the tracks:

- **Underpass first,** then a bridge. Southern California's commuter railroad also prefers underpasses at stations, because elevators are hard to keep running, and it allows no new street-level walking crossings to its platforms.<Citation index={7} />
- **How often:** the usual spacing for walking and biking links, about every 330 ft, is a goal here rather than a rule.
- **What comes first:** stations, schools, and paths people already use.

[Railroad Grade Crossing](/patterns/intersections/railroad-grade-crossing/) <IdPill id="INT-RGC-15" /> covers the crossings that stay, and when one can close. [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> covers the links.

### Stations in the middle of a freeway

These are discouraged. They are cheaper to build, because less land has to be bought and there is less traffic to cross.<Citation index={8} /> Riders pay for it:

- **Noise:** the 16 stations in Los Angeles County's highway medians averaged from the high 70s to the high 80s in decibels, like standing close to a passing truck.<Citation index={9} />
- **Dirty air:** on 17 Los Angeles light rail platforms, those in a freeway median had about 35,100 tiny particles per cubic centimeter of air, against 20,000 on those in a city street. They were louder too, at 83 decibels against 62.<Citation index={8} />
- **Long walks and lost land:** at Racine station in Chicago, riders walk more than 300 ft just to cross the freeway. The road takes about 1.2 million square feet within a quarter mile that could hold homes and shops.<Citation index={10} />

The noise and air figures come from Los Angeles only. No study was found comparing ridership at these stations with ridership elsewhere, though the noise study's authors warn that lost riders could cancel the savings.<Citation index={9} />

Where a line has no other route, the station needs enclosed waiting areas, sound walls, and short covered walks from both sides. An open concrete canopy isn't enough: it reflects noise back onto the platform.<Citation index={9} />

### Getting to the station

People arrive on foot first, then by bike, bus, drop-off, and park and ride, in that order. [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> covers bus connections, and [Metro Station](/patterns/facilities/metro-station/) <IdPill id="FAC-MST-11" /> covers entrances, elevators and platforms. A path along the tracks follows [Rail-with-Trail Corridor](/patterns/corridors/rail-with-trail-corridor/) <IdPill id="CDR-RWT-04" />.

## Related patterns

<div class="cw-links">

- [Metro Line](/patterns/transit/metro-line/) <IdPill id="TRN-MET-01" /> (heavy rail: frequent, fully separated city trains)
- [Intercity and High-Speed Rail](/patterns/transit/intercity-high-speed-rail/) <IdPill id="TRN-IHR-02" /> (longer trips between cities)
- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (transit in its own lanes, in the street)
- [Transit Alignment Corridor](/patterns/corridors/transit-alignment-corridor/) <IdPill id="CDR-TAC-06" /> (planning a whole transit line that runs in the street)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (where riders reach the train)
- [Railroad Grade Crossing](/patterns/intersections/railroad-grade-crossing/) <IdPill id="INT-RGC-15" /> (existing street-level crossings)
- [Rail-with-Trail Corridor](/patterns/corridors/rail-with-trail-corridor/) <IdPill id="CDR-RWT-04" /> (a path beside the tracks)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FTA, National Transit Database Glossary.](https://www.transit.dot.gov/ntd/national-transit-database-ntd-glossary)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Southern California Regional Rail Authority (Metrolink), *Design Criteria Manual* (March 2024), Chapter 7, station spacing, PDF page 56.](https://metrolinktrains.com/globalassets/about/engineering/scrra_design_criteria_manual.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Metropolitan Council, *Regional Transitway Guidelines*, Chapter 3, Table 3-1.](https://metrocouncil.org/Transportation/Publications-And-Resources/Regional-Transitway-Guidelines-Chapter-3-Station-S.aspx)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Guerra, E., and Cervero, R., *Urban Densities and Transit: A Multi-Dimensional Perspective* (UC Berkeley Institute of Transportation Studies, 2011).](https://its.berkeley.edu/publications/urban-densities-and-transit-multi-dimensional-perspective) Only the abstract was read.
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [49 CFR § 213.347, automotive or railroad crossings at grade.](https://www.law.cornell.edu/cfr/text/49/213.347)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [49 CFR § 213.307, speed limits by class of track.](https://www.law.cornell.edu/cfr/text/49/213.307)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Southern California Regional Rail Authority (Metrolink), *Design Criteria Manual* (March 2024), Chapter 7, platforms and crossings, PDF pages 59 and 60.](https://metrolinktrains.com/globalassets/about/engineering/scrra_design_criteria_manual.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [D. Houston et al., "The cost of convenience: Air pollution and noise on freeway and arterial light rail station platforms in Los Angeles," *Transportation Research Part D* 49 (2016).](https://www.worldtransitresearch.info/research/6106) Only the abstract was read.
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [A. Schaffer, "Passenger Exposure to Noise at Transit Platforms in Los Angeles" (2012), UCLA policy brief by N. Holmes.](https://www.lewis.ucla.edu/wp-content/uploads/sites/17/2018/09/Cant-Hear-the-Train-Comin_-Passenger-Exposure-to-Noise-at-Los-Angeles-Transit-Platforms.pdf) The brief was read, not the full study.
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Y. Freemark, "Transit Stations along Highways Expose Riders to Pollution and Limit Development Opportunities," Urban Institute (July 2024), a commentary.](https://www.urban.org/urban-wire/transit-stations-along-highways-expose-riders-pollution-and-limit-development)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [Utah Transit Authority, *Design Criteria Manual* (2024), PDF pages 44, 152, 202 and 203.](https://atwww.rideuta.com/-/media/Files/Doing-Business/Design-Info/UTA_Design_Criteria_Manual_R1_2024_10_01.pdf) The link did not open on December 30, 2026.
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [Sound Transit, *East Link Segment A* fact sheet (July 2011), page 2, I-90 cross-section.](https://www.soundtransit.org/sites/default/files/documents/pdf/projects/eastlink/factsheets/SegA_EL_Factsheet_070111.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [California Department of Transportation, *Highway Design Manual*, Chapter 300 (July 2020), Section 305.1, median standards.](https://dot.ca.gov/-/media/dot-media/programs/design/documents/chp0300-a11y.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [*Ontwerp-Tracébesluit HSL-Zuid*, Breda map sheets (October 1997, in Dutch), sheet 99.](https://open.rijkswaterstaat.nl/publish/pages/51684/70626-7.pdf) Widths were measured from the drawing.
