---
title: "Depaving / pavement-to-gravel conversion"
description: "Converts a paved roadway to a gravel or unpaved surface, typically on a low-volume rural or exurban road, reducing both construction cost and vehicle speed."
patternId: RFT-CDR-10
date: 2026-09-03
image: /patterns/rft-cdr-10-depaving-pavement-to-gravel.png
llms: "Converts a paved roadway to a gravel or unpaved surface on a low-volume rural or exurban road, reducing maintenance cost and naturally discouraging high speeds."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/rft-cdr-10'
</script>

Converts a paved roadway to a gravel or unpaved surface, typically on a low-volume rural or exurban road, reducing both construction cost and vehicle speed.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" retrofit />

## Overview

This is the outlier among Corridor retrofit strategies: its primary driver is usually cost and maintenance burden rather than safety countermeasure evidence, though it carries real traffic-calming and financial benefits on the right road. A paved rural road that sees very low traffic volume can cost more to maintain as pavement than it would as gravel, and a gravel surface naturally discourages high speeds.

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

<div class="cw-links">

- [Rural Collector / Farm-to-Market Road](/patterns/collectors/rural-collector/) <IdPill id="COL-FTM-02" />

</div>

<div class="cw-facts">
<div class="cw-fact">

## Applicability and thresholds

Applicable to low-volume rural or exurban roads where paving costs exceed the practical benefit of a paved surface for the traffic actually using it. Not applicable to any corridor carrying meaningful through-traffic volume, transit service, or bicycle commuting demand, all of which benefit materially from a paved surface.

</div>
<div class="cw-fact">

## Evidence and effectiveness

Minnesota's GreenStep Cities program lists retention of a gravel road, or conversion of a paved road to gravel, as a traffic-calming and financial best practice for appropriate low-volume roads.<Citation index={1} />

</div>
<div class="cw-fact">

## Getting it built

This strategy sits differently on the construction spectrum than most others in this catalog: it moves toward less permanent infrastructure rather than more, and doesn't have a meaningful demonstration or pilot stage in the usual sense. The decision is typically made and executed directly, based on cost analysis rather than iterative testing. See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

</div>
<div class="cw-fact">

## Who can move this

Usually a county or rural township public works decision, based on maintenance budget analysis rather than a formal safety or capacity process. See [Funding & Financing Mechanisms](/guide/funding-financing-mechanisms/).

</div>
</div>

## Related retrofit strategies

None currently cataloged.

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Minnesota Pollution Control Agency, GreenStep Cities, "Implement Traffic Calming Policy/Measures," best practice action referencing gravel road retention and conversion.](https://greenstep.pca.state.mn.us/best_practice_action/implement-traffic-calming-policymeasures-including-lane-conversions-road-diets)
