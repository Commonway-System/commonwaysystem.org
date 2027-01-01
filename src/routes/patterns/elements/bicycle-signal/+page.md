---
title: "Bicycle Signal"
description: "A traffic light with bicycle symbols that gives people biking their own signal, separate from the ones for drivers and people walking."
patternId: ELM-BCS-16
status: situational
date: 2026-08-31
image: /patterns/elm-bcs-16-bicycle-signal.png
llms: "A traffic light with bicycle symbols that gives people biking their own signal, separate from the ones for drivers and people walking. It may show green only when no car may turn across the riders."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-bcs-16'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A traffic light with bicycle symbols that gives people biking their own signal, separate from the ones for drivers and people walking.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

The Overview illustration is based on a [photo by Paul Krueger](https://commons.wikimedia.org/wiki/File:Dunsmuir_Separated_Bike_Lanes_104.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Where turning cars cross a bike lane at a signal, a shared green sends both through at once. A bike signal can separate them in time.

It may be used only for a marked bike lane or a separate path, never for riders sharing a lane with cars. **A bike green shows only when no car may turn across the riders, turns on red included.**<Citation index={1} />

## Key considerations

### When to give bikes their own phase

The Commonway System uses a separate bike signal phase above these numbers of turning cars in each signal cycle, taken from NACTO:<Citation index={2} />

| Bike lane crossed | Right turns | Left turns |
| --- | --- | --- |
| One-way | About 2.5 | About 2 |
| Two-way | About 2 | About 1 |

With cycles of 60 to 90 seconds, 2.5 turns a cycle is about 100 to 150 cars an hour. The bike phase comes up automatically, without a button. These counts are guidance, not crash results.

Washington, DC, uses a different test: a separate phase where, in the same peak hour, there are more than 50 bikes and the number of bikes times the number of vehicles entering the intersection is above 50,000.<Citation index={3} />

Other uses include a head start (leading interval), a lane going against car traffic, a through lane to the right of a right turn lane, unusual movements, and crossings between intersections.<Citation index={1} /> Every signal the Commonway System keeps or builds is also a [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" />.

### Hardware

| Part | Dimension |
| --- | --- |
| Main signal face | 8 or 12 in lenses with bike symbols |
| Extra near-side face | Required where the main face is more than 120 ft past the stop line; advised beyond 80 ft |
| Distance from a car signal face | 3 ft at least |
| Bottom of the housing, beside the roadway | 7 ft at least |
| Yellow | 3 seconds at least is advised |

All from the federal manual.<Citation index={1} /> A "Bicycle Signal" sign goes beside each face, except a small 4 in near-side one.<Citation index={1} />

### Evidence

New York City's results are mixed. At 53 intersections where protected lanes came with fully separate phases, bike injury crashes per million riders fell from 4.3 to 2.0. Where riders and turning cars shared a merging zone instead, rates ended lower (1.4 at 71 intersections). The two groups of sites differ too much to compare directly.<Citation index={4} />

Separating movements in time costs delay. An Oregon study found that head starts and separate phases add waiting for drivers, and that one kind of head start moved the risk to later in the green.<Citation index={5} />

## Related patterns

<div class="cw-links">

- [Traffic Signal](/patterns/elements/traffic-signal/) <IdPill id="ELM-TFS-14" /> (the equipment this joins)
- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> (the lane it most often serves)
- [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" /> (the corner it usually sits at)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Chapter 4H, "Bicycle Signals."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Contextual Guidance for Phase Separation."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/signal-phasing-and-timing-strategies/contextual-guidance-for-phase-separation/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [District Department of Transportation (Washington, DC), *Bicycle Facility Design Guide*, Version 2 (2020), Section 4.3.3, "Bicycle Signal Head."](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [New York City DOT, *Cycling at a Crossroads* (2018), PDF page 20.](https://www.nyc.gov/html/dot/downloads/pdf/cycling-at-a-crossroads-2018.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Kothuri, S. et al., *Alternative Intersection Signal Control Strategies to Reduce Conflict*, NITC-RR-897 (2018).](https://ppms.trec.pdx.edu/media/project_files/NITC-RR-897_Alternate_Signal_Control_Strategies_Reduce_Conflict_dq5GOc0.pdf)
