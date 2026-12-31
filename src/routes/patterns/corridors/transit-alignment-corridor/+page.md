---
title: "Transit Alignment Corridor"
description: "A street corridor planned from end to end around a transit line that runs in the street: light rail, streetcar, or buses in their own lanes."
patternId: CDR-TAC-06
status: situational
date: 2026-08-31
image: /patterns/cdr-tac-06-transit-alignment-corridor.jpeg
llms: "A street corridor planned from end to end around a transit line that runs in the street: light rail, streetcar, or buses in their own lanes. It covers what one block can't settle: where the lanes run, the order of stations, and the homes, jobs and walking routes around them."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/cdr-tac-06'
</script>

A street corridor planned from end to end around a transit line that runs in the street: light rail, streetcar, or buses in their own lanes.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

[Arterial Transit](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> shows one stretch of street. This page is about the whole line: which part of the street it uses, where the stations go, and what is built around them.

Planned a block at a time, a line can work at one point and fail at the next. The transit lane ends just before the worst traffic, or the stations miss the places people are going. This is the Commonway System's own judgment; no study measuring the harm was found. The Minneapolis–Saint Paul region's guidelines do plan stations this way, setting an average spacing for the whole line rather than a rule for each stop.<Citation index={1} />

It is rated Situational because it depends on having enough riders, and that depends on what is built near the stations.

## Key considerations

### Lines in the street

This pattern covers transit running in the street. A line on its own right of way is [Freeway-scale Transit](/patterns/freeways/freeway-transit/) <IdPill id="FRE-FTR-04" />. Where a path runs beside such a line, see [Rail-with-Trail Corridor](/patterns/corridors/rail-with-trail-corridor/) <IdPill id="CDR-RWT-04" />.

### What stays the same and what changes

This split is the Commonway System's own advice.

- **Stays the same:** the transit lanes and the side of the street they use. A change comes at a station or a big intersection, where a signal can manage it.
- **Changes with the place:** car speed, sidewalk width and how far apart the crossings are.
- **Gaps:** where transit has to share a lane with cars, the gap is short, away from the worst traffic, and has a signal that lets transit go first.

One line can be several legal types at once. The federal sign manual sorts light rail by how separate it is, and the crossing signals each stretch needs depend on that.<Citation index={2} /> Trains also run faster where they are fenced off, and crashes there are more often deadly,<Citation index={3} /> so crossings have to be stronger on those stretches.

### Stations, in order

Place all the stations at once, as one sequence, with a signal-controlled crossing at each.

| Service | Distance between stations |
| --- | --- |
| Rapid bus, NACTO | A quarter to half a mile<Citation index={4} /> |
| Rapid bus on arterials, Minneapolis–Saint Paul | A quarter to half a mile on average<Citation index={1} /> |
| Light rail, Minneapolis–Saint Paul, outside the two downtowns | One mile on average, never under half a mile<Citation index={1} /> |

For buses in their own lanes, the Commonway System uses the same range: a quarter to half a mile, and closer in Core and Urban places. A station may sit outside it for good reason; [Arterial Transit](/patterns/arterials/arterial-transit/#station-spacing) <IdPill id="ART-ATR-04" /> has the details. For rail, the Commonway System sets no number. The transit agency decides.

### Homes and jobs near stations

A UC Berkeley study found that light rail needed about 30 residents per gross acre near stations, and heavy rail about 45, to rank among the most cost-effective quarter of US rail projects. It also found that more density would add many riders, most of all with jobs within a quarter mile of stations and homes within half a mile.<Citation index={5} /> The San Francisco Bay Area's policy asks for zoning of at least 50 homes per net acre near light rail and bus rapid transit.<Citation index={6} />

The two use different units, so don't compare them directly. They are guides to plan toward, not a test a town must pass.

### Walking to the line

Riders come from farther than the usual circles on a map suggest. In Montreal, 85% of people walking from home to a bus came from within about 1,720 ft (524 m), where planners often assume 1,300 ft (400 m).<Citation index={7} /> So study the real walking routes: side streets and paths that lead to each station, and [safe crossings](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> of the street itself.

### Who has to agree

The street belongs to a city or state, the line to a transit agency, and the zoning to every town along it. In the Bay Area, a transit extension can get certain regional money only if its project and towns meet the density policy.<Citation index={6} /> For light rail, federal rules bring in one more group: a team from the road agency and the transit agency has to study each new or changed crossing.<Citation index={8} />

## Related patterns

<div class="cw-links">

- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (the street itself: lanes, left turns, signals and crossings)
- [Freeway-scale Transit (Commuter / Heavy Rail)](/patterns/freeways/freeway-transit/) <IdPill id="FRE-FTR-04" /> (rail on its own right of way)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (where lines meet)
- [Transit priority lane retrofit](/retrofits/corridor/transit-priority-lane-retrofit/) <IdPill id="RFT-CDR-06" /> (adding transit lanes to an existing street)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Metropolitan Council, *Regional Transitway Guidelines*, Chapter 3, sections 3.6 and 3.7 and Table 3-1.](https://metrocouncil.org/Transportation/Publications-And-Resources/Regional-Transitway-Guidelines-Chapter-3-Station-S.aspx)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 8A.02 and 8A.04, light rail alignments and crossings.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Sound Transit, *East Link Project Final EIS*, Appendix E, "National Research Safety Statistics on Light Rail" (July 2011).](https://www.soundtransit.org/sites/default/files/documents/pdf/projects/eastlink/eis_2011/18_apph1_appe_nationalresearchsafetystatisticsonlightrail.pdf) It reports TCRP Report 69, which was not read.
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "From Stops to Stations."](https://nacto.org/publication/transit-street-design-guide/transit-system-strategies/network-strategies/from-stops-to-stations/)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Guerra, E., and Cervero, R., *Urban Densities and Transit: A Multi-Dimensional Perspective* (UC Berkeley Institute of Transportation Studies, 2011).](https://its.berkeley.edu/publications/urban-densities-and-transit-multi-dimensional-perspective) Only the abstract was read.
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Metropolitan Transportation Commission, Resolution 4530 (Revised), Transit-Oriented Communities Policy, Attachment A.](https://es.mtc.ca.gov/sites/default/files/documents/2024-06/RES-4530_approved.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [A. El-Geneidy et al., "New evidence on walking distances to transit stops," *Transportation* 41 (2014).](https://ideas.repec.org/a/kap/transp/v41y2014i1p193-210.html) Only the abstract was read.
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 8A.03, traffic control at grade crossings.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
