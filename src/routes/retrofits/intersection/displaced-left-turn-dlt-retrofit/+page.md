---
title: "Displaced Left-Turn (DLT) retrofit"
description: "Shifts the left-turn lane to the opposing side of oncoming traffic upstream of the main intersection, letting left-turning and opposing through traffic move simultaneously without a dedicated protected phase."
patternId: RFT-INT-04
date: 2026-09-03
image: /patterns/rft-int-04-displaced-left-turn-dlt-retrofit.png
llms: "Also known as a continuous flow intersection, shifts the left-turn lane to the opposing side of oncoming traffic upstream, letting left-turning and through traffic move simultaneously, a lower-cost alternative to a grade-separated interchange."
---

<script>
  import viewerData from '$lib/data/street-configs/rft-int-04'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Shifts the left-turn lane to the opposing side of oncoming traffic upstream of the main intersection, letting left-turning and opposing through traffic move simultaneously without a dedicated protected phase.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" retrofit />

## Overview

Also known as a continuous flow intersection, this retrofit resolves the same unprotected-left-turn conflict that Median U-Turn and RCUT address, but through signalized displacement rather than a median crossover. A driver turning left crosses opposing traffic at a signal well before the main intersection, then proceeds through the main intersection on a green phase running concurrently with through traffic in both directions, since the crossing conflict has already been resolved upstream.

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

<div class="cw-links">

- [Displaced Left-Turn (DLT)](/patterns/intersections/displaced-left-turn/) <IdPill id="INT-DLT-14" />

</div>

<div class="cw-facts">
<div class="cw-fact">

## Applicability and thresholds

It takes more land than a conventional intersection, which is this retrofit's main limitation.<Citation index={2} /> It belongs only in Suburban places, at very busy intersections, and in place of something bigger such as an interchange.

A [roundabout](/patterns/intersections/roundabout/) is still the default. Because this design needs signals, it needs what any [signal](/patterns/intersections/signal/) needs: at least one federal warrant met, and written reasons why a roundabout won't work. It is a poor fit where many people walk or bike.

</div>
<div class="cw-fact">

## Evidence and effectiveness

It costs less than a grade-separated interchange and is faster to build.<Citation index={1} /><Citation index={2} /> Its main purpose is to move more cars, which the Commonway System counts as a cost, because it tends to bring more driving. See [Induced Demand](/guide/induced-demand/).

The crash studies conflict. A North Carolina study of 16 sites found 12 percent fewer crashes. The same report describes an earlier study that found 11 percent more.<Citation index={3} /> Nothing reliable was found on people walking or biking.

</div>
<div class="cw-fact">

## Getting it built

Cannot be piloted informally. Widening for the displaced left-turn crossing is real, costly construction, frequently impacting adjoining properties given the additional area required. This strategy effectively starts at Permanent on the construction spectrum. See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

An Intersection Control Evaluation is standard practice, and given the higher cost and impact of this design relative to Median U-Turn or RCUT, is particularly important for justifying the additional expense. See [Decision & Evaluation Processes](/guide/decision-evaluation-processes/).

</div>
<div class="cw-fact">

## Who can move this

Typically a state DOT or large-city capital project, given the cost and right-of-way scope involved. See [Legal & Planning Mechanisms](/guide/legal-planning-mechanisms/) and [Funding & Financing Mechanisms](/guide/funding-financing-mechanisms/).

</div>
</div>

## Related retrofit strategies

<div class="cw-links">

- [Median U-Turn (MUT) retrofit](/retrofits/intersection/median-u-turn-mut-retrofit/) <IdPill id="RFT-INT-02" />
- [Restricted Crossing U-Turn (RCUT) retrofit](/retrofits/intersection/restricted-crossing-u-turn-rcut-retrofit/) <IdPill id="RFT-INT-03" /> (the two alternatives addressing the same underlying unprotected-left-turn problem)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> ["Unconventional Arterial Intersection Designs under Connected and Automated Vehicle Environment: A Survey," on Displaced Left-turn Intersection design and cost tradeoffs relative to grade-separated interchanges.](https://arxiv.org/abs/1811.03074)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Federal Highway Administration, *Alternative Intersections/Interchanges: Informational Report (AIIR)*, FHWA-HRT-09-060 (2010), Chapter 2. Land, construction cost, and comparison with a grade-separated interchange.](https://www.fhwa.dot.gov/publications/research/safety/09060/09060.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [North Carolina Department of Transportation, project 2020-29, final report on continuous flow intersection safety, FHWA/NC/2020-29 (August 2022), PDF pages 3 to 6, 20 to 22, 43 to 47 and 52.](https://connect.ncdot.gov/projects/research/RNAProjDocs/2020-29%20Final%20Report.pdf)
