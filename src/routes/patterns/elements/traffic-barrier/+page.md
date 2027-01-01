---
title: "Traffic Barrier"
description: "A guardrail, concrete wall or cable fence along a road that redirects a vehicle before it reaches something more dangerous."
patternId: ELM-TRB-23
status: situational
date: 2026-08-31
image: /patterns/elm-trb-23-traffic-barrier.png
llms: "A guardrail, concrete wall or cable fence along a road that redirects a vehicle before it reaches something more dangerous. Mainly for highways and rural roads, after trying a slower road or removing or moving the hazard."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-trb-23'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A guardrail, concrete wall or cable fence along a road that redirects a vehicle before it reaches something more dangerous.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A steep drop, a bridge pier or oncoming traffic can kill. A barrier can turn that crash into a lesser one. But it is also something to hit, so it belongs only where it is likely to reduce harm.<Citation index={1} /><Citation index={2} /> It is mainly for highways and rural roads.

## Key considerations

### Try these first

1. Ask whether the road could run slower. This step is the Commonway System's own.
2. Remove the hazard.
3. Move it farther from the road.
4. Make it break away, or make the slope one a vehicle can cross.
5. Only then shield it with a barrier.

Steps 2 to 5 follow Washington State's order.<Citation index={3} /> Washington applies its wide "clear zone" beside the road on rural roads, limited-access roads and streets at 40 mph or more, not on most town streets at 35 or less.<Citation index={3} />

### Types

A barrier needs room to bend behind it:<Citation index={4} />

| Type | Room behind |
| --- | --- |
| Steel cable | 6 to 10 ft |
| Steel guardrail | 5 ft, or 3 to 4 ft with closer posts |
| Precast concrete, not anchored | 6 ft |
| Precast concrete, anchored | 2 ft |
| Concrete set in the ground | None |

Barriers are crash-tested to "test levels" under MASH, the national test manual.<Citation index={5} /> The level matches the speed and the largest vehicle expected: the first three test cars and pickups, and higher ones add trucks.<Citation index={6} /> The ends need their own treatment: see [Crash Cushion / End Terminal](/patterns/elements/crash-cushion-end-terminal/).

### Motorcyclists

In 2005, motorcyclists were 42% of US guardrail deaths but about 3% of vehicles.<Citation index={7} /> The original data were not read. The Commonway System's own rule: steel guardrails on curves and ramps need a lower rail, which keeps a sliding rider away from the posts. No crash results for lower rails were found.

### Cable on medians

In Illinois and Kentucky, adding cable barrier to divided roads that already had rumble strips raised total crashes about 27%, but cut injury crashes 22 to 24% and head-on and sideswipe crashes between opposite directions 48%.<Citation index={8} />

Cable barriers on 2+1 roads (a passing lane that switches sides) stay allowed. In Sweden, motorcyclists' injury risk fell 40 to 50% with them compared with the old undivided roads, though a Dutch study that reports this figure still ranks a protected guardrail safer for riders.<Citation index={9} /> The Swedish study itself was not read. Designers compare the two where many motorcyclists ride or curves are sharp.

### Walking and biking

A guardrail behind a sidewalk guards what is past it, not the people walking.<Citation index={10} /> Where a bike lane runs within 5 ft of a barrier, it should be at least 42 in tall so riders don't topple over it.<Citation index={11} /> For curbs and barriers that protect bike lanes, see [Protected Bike Lane](/patterns/elements/protected-bike-lane-cycle-track/).

## Related patterns

<div class="cw-links">

- [Crash Cushion / End Terminal](/patterns/elements/crash-cushion-end-terminal/) <IdPill id="ELM-CCT-24" /> (the ends)
- [Bollard](/patterns/elements/bollard/) <IdPill id="ELM-BOL-25" /> (posts for slow places)
- [Protected Bike Lane](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1610, "Traffic Barriers," Sections 1610.01 to 1610.03 (November 2026).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1610.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [American Association of State Highway and Transportation Officials, *Roadside Design Guide*, 4th ed.](https://store.transportation.org/Item/PublicationDetail?ID=1802) The text is sold and was not read; the rule is cited here from the Washington manual.
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1600, "Roadside Safety," Section 1600.02 (November 2026).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1600.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1610, "Traffic Barriers," Section 1610.03(5) and Exhibit 1610-4 (November 2026).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1610.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [American Association of State Highway and Transportation Officials, *Manual for Assessing Safety Hardware* (MASH), 2016, crash test levels.](https://store.transportation.org/item/publicationdetail/2707) Read through the Washington manual.
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1610, "Traffic Barriers," Section 1610.02, "Barrier Impacts" (November 2026).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1610.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [New Jersey DOT, *New Jersey Motorcycle Fatality Rates*, FHWA-NJ-2010-003 (December 2009), literature review of barrier crashes.](https://www.nj.gov/transportation/business/research/reports/FHWA-NJ-2010-003.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [FHWA-HRT-17-070, safety evaluation of cable median barriers in combination with inside shoulder rumble strips.](https://www.fhwa.dot.gov/publications/research/safety/17070/17070.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Study for Rijkswaterstaat on physical separation of two-lane regional roads (June 2020, in Dutch), pages 9 and 31.](https://zoek.officielebekendmakingen.nl/blg-954433.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1610, "Traffic Barriers," Section 1610.04(2), guardrail behind curb and sidewalk (November 2026).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1610.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1520, "Roadway Bicycle Facilities," Section 1520.07 (November 2026).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1520.pdf)
