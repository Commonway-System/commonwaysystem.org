---
title: "Restricted Crossing U-Turn (RCUT) retrofit"
description: "Reroutes both left-turn and through movements from the minor road, requiring drivers to turn right onto the major road first, then complete a U-turn at a designated median crossover."
patternId: RFT-INT-03
date: 2026-09-03
image: /patterns/rft-int-03-restricted-crossing-u-turn-rcut-retrofit.png
llms: "Also known as a J-turn or superstreet, reroutes both left-turn and through movements from the minor road to a right turn plus U-turn at a median crossover, letting the main intersection focus on major-road through traffic."
---

<script>
  import viewerData from '$lib/data/street-configs/rft-int-03'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Reroutes both left-turn and through movements from the minor road, requiring drivers to turn right onto the major road first, then complete a U-turn at a designated median crossover. Also known as a J-turn or superstreet.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" retrofit />

## Overview

RCUT goes a step further than a standard median U-turn retrofit: it removes the minor road's direct through movement across the major road entirely, not just its left turn. A driver crossing the major road from the minor approach turns right, merges, then makes a U-turn to continue in the direction they originally needed. This lets the main intersection focus entirely on major-road through movement, since it no longer needs to serve conflicting minor-road crossing traffic at all.

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

<div class="cw-links">

- [Restricted Crossing U-Turn (RCUT)](/patterns/intersections/restricted-crossing-u-turn/) <IdPill id="INT-RCU-13" />

</div>

<div class="cw-facts">
<div class="cw-fact">

## Applicability and thresholds

A [roundabout](/patterns/intersections/roundabout/) is the default where bigger roads meet. This design is an exception, and only when all of these are true. The list is the Commonway System's own rule:

- The road already exists, and is already wide and divided.
- Written reasons show why a roundabout won't work there.
- Nothing is widened to fit it.
- Few people cross on foot or by bike.
- If it has traffic signals, the reasons any [signal](/patterns/intersections/signal/) needs are written down too.

A fast four-lane rural highway with a record of side road crashes is where this may be the practical fix. Versions with and without signals exist, with median width sized to the design vehicle's turning requirements.<Citation index={1} /> Particularly beneficial where large trucks are common, since the design gives them a single direction of traffic to focus on rather than requiring a gap-judgment across the full width of opposing traffic.

</div>
<div class="cw-fact">

## Evidence and effectiveness

The strong results are for rural sites without signals. At 25 sites in Minnesota, crashes that killed or seriously injured someone fell 69 percent. Rear-end crashes doubled, and the total number of crashes didn't clearly change.<Citation index={4} /> Kentucky reports 82 percent fewer injuries across its sites, from simple before-and-after counts.<Citation index={3} />

With signals, the case is weak: across 11 sites in four states, crashes fell 15 percent and injury crashes 22 percent, but neither result was statistically firm.<Citation index={5} /> No crash study of people walking or biking was found.

</div>
<div class="cw-fact">

## Getting it built

Cannot be piloted informally. Wisconsin DOT notes RCUT designs are easily retrofitted, often without purchasing additional right-of-way, since the crossover reuses existing median width, but the crossover construction itself is still real, permanent infrastructure.<Citation index={2} /> This strategy effectively starts at Permanent on the construction spectrum. See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

An Intersection Control Evaluation is standard practice for this geometry. See [Decision & Evaluation Processes](/guide/decision-evaluation-processes/).

</div>
<div class="cw-fact">

## Who can move this

Typically a state DOT capital project, since RCUT is used almost exclusively on state-maintained highways rather than local streets. See [Legal & Planning Mechanisms](/guide/legal-planning-mechanisms/).

</div>
</div>

## Related retrofit strategies

<div class="cw-links">

- [Median U-Turn (MUT) retrofit](/retrofits/intersection/median-u-turn-mut-retrofit/) <IdPill id="RFT-INT-02" /> (the related, less restrictive geometry that still allows a direct minor-road through movement)
- [Displaced Left-Turn (DLT) retrofit](/retrofits/intersection/displaced-left-turn-dlt-retrofit/) <IdPill id="RFT-INT-04" /> (an alternative approach to the same unprotected-left-turn and through-crossing problem)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, "14.6 Restricted Crossing U-Turn Intersection (RCUT)."](https://www.txdot.gov/manuals/des/rdw/chapter-14--alternative-intersections-and-intercha/14-6-restricted-crossing-u-turn-intersection--rcut.html)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Wisconsin Department of Transportation, "Restricted Crossing U-Turn (RCUT) Intersections."](https://wisconsindot.gov/Pages/safety/safety-eng/rcut.aspx)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Kentucky Transportation Cabinet, "Reduced Conflict U-Turn," SAFERoads Solutions, before-after crash data.](https://transportation.ky.gov/saferoadsolutions/Pages/RCUT.aspx)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Minnesota Department of Transportation, *Traffic Safety Evaluation at Reduced Conflict Intersections in Minnesota*, MN 2021-22 (August 2021), PDF pages 9 to 18.](https://www.dot.mn.gov/trafficeng/safety/docs/reduced-conflict-intersection-safety-eval-2021.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Federal Highway Administration, *Safety Evaluation of Signalized Restricted Crossing U-Turn Intersections*, FHWA-HRT-17-082 (December 2017), PDF pages 9, 42, 47 and 55.](https://www.fhwa.dot.gov/publications/research/safety/17082/17082.pdf)
