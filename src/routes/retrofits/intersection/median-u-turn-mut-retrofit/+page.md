---
title: "Median U-Turn (MUT) retrofit"
description: "Moves left turns away from the main intersection: drivers go past it or turn right first, then make a U-turn at a median opening downstream."
patternId: RFT-INT-02
date: 2026-09-03
image: /patterns/rft-int-02-median-u-turn-mut-retrofit.png
llms: "Also known as a Michigan U-turn, moves left turns away from the main intersection to a median crossover downstream, reducing conflict points and signal complexity."
---

<script>
  import viewerData from '$lib/data/street-configs/rft-int-02'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Moves left turns away from the main intersection: drivers go past it or turn right first, then make a U-turn at a median opening downstream.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" retrofit />

The Overview illustration is based on a [photo by Michael Rivera](https://commons.wikimedia.org/wiki/File:EB_US_84_Crossroad_Roy_Hallman_Road_Hallman_Circle,_Thomas_County_dashcam.jpg), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and changed.

## Overview

Also known as a Michigan U-turn, this retrofit removes direct and unprotected left turns from the main intersection entirely by relocating them to a signalized or unsignalized median crossover a short distance away. This reduces the conflict points at the primary intersection and shortens the left-turn phase a signal there needs to serve, in exchange for a slightly longer path for the rerouted movement.

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

<div class="cw-links">

- [Median U-Turn (MUT)](/patterns/intersections/median-u-turn/) <IdPill id="INT-MUT-12" />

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

The existing median has to be wide enough for the vehicles that will turn there. Most commonly applied on divided arterials and highways with four or more lanes, where a conventional left turn from the minor approach would otherwise cross multiple lanes of opposing traffic at once.<Citation index={2} />

</div>
<div class="cw-fact">

## Evidence and effectiveness

Mainly, it moves more cars. Indiana expects 20 to 50 percent more traffic capacity and about a third fewer stops.<Citation index={1} /><Citation index={3} /> The Commonway System counts added capacity as a cost to weigh, not a benefit, because it tends to bring more driving. See [Induced Demand](/guide/induced-demand/).

It also takes away the left turns that cause many head-on and side crashes. The crash studies are on [Median U-Turn (MUT)](/patterns/intersections/median-u-turn/) <IdPill id="INT-MUT-12" />. Nothing found shows whether it is safer for people walking or biking.

</div>
<div class="cw-fact">

## Getting it built

Cannot be piloted informally. Retrofitting a standard intersection to this geometry costs from a few hundred thousand dollars to more than a million, and takes real construction in the median and, often, signal relocation. This strategy effectively starts at Permanent on the construction spectrum. See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

An Intersection Control Evaluation is standard practice, comparing this geometry against a conventional signal or other alternative intersection designs using safety and operational data. See [Decision & Evaluation Processes](/guide/decision-evaluation-processes/).

</div>
<div class="cw-fact">

## Who can move this

Typically a state DOT capital project, given the scale of median reconstruction involved, though a state highway running through a small city may still be responsive to local advocacy given the safety case. See [Legal & Planning Mechanisms](/guide/legal-planning-mechanisms/) and [Funding & Financing Mechanisms](/guide/funding-financing-mechanisms/).

</div>
</div>

## Related retrofit strategies

<div class="cw-links">

- [Restricted Crossing U-Turn (RCUT) retrofit](/retrofits/intersection/restricted-crossing-u-turn-rcut-retrofit/) <IdPill id="RFT-INT-03" /> (a closely related median U-turn geometry that also restricts the minor-road through movement)
- [Displaced Left-Turn (DLT) retrofit](/retrofits/intersection/displaced-left-turn-dlt-retrofit/) <IdPill id="RFT-INT-04" /> (an alternative approach to the same unprotected-left-turn problem)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Indiana Department of Transportation, "Median U-turns."](https://www.in.gov/indot/traffic-engineering/median-u-turn/)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Federal Highway Administration, "Chapter 2. Intersections," *Handbook for Designing Roadways for the Aging Population*.](https://highways.dot.gov/safety/other/older-road-user/handbook-designing-roadways-aging-population/chapter-2-intersections)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> ["Evaluating the Operational Features of an Unconventional Dual-Bay U-Turn Design for Intersections."](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0158914)
