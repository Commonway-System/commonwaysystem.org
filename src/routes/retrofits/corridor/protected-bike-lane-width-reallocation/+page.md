---
title: "Protected bike lane retrofit via lane-width reallocation"
description: "Installs a physically separated bike lane by narrowing existing travel lanes and reallocating the recovered width, without removing a lane or on-street parking."
patternId: RFT-CDR-07
date: 2026-09-03
image: /patterns/rft-cdr-07-protected-bike-lane-width-reallocation.png
llms: "Installs a physically separated bike lane by narrowing existing travel lanes and reallocating the recovered width, without removing a lane or on-street parking, the lightest-touch of the three protected bike lane retrofits."
---

<script>
  import viewerData from '$lib/data/street-configs/rft-cdr-07'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Installs a physically separated bike lane by narrowing existing travel lanes and reallocating the recovered width, without removing a lane or on-street parking.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" retrofit />

The Overview illustration is based on a [photo by Payton Chung](https://commons.wikimedia.org/wiki/File:15th_St_buffered_contraflow_bike_lane_%285081595832%29.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

## Overview

This is the lightest-touch of the three protected bike lane retrofits. AASHTO's Green Book allows narrower vehicle lanes, down to 10 feet, in many contexts, and a four-lane arterial with turn lanes can often be restriped during routine maintenance to include a buffer and a physically separated bike lane without touching lane count or parking at all.<Citation index={1} />

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

<div class="cw-links">

- [Bike Highway](/patterns/collectors/bike-highway/) <IdPill id="COL-BHG-04" />
- [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" /> with [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />

</div>

<div class="cw-facts">
<div class="cw-fact">

## Applicability and thresholds

Most applicable where existing lanes are wider than required for safe operation at the corridor's design speed, giving enough recoverable width to build a genuine physical buffer rather than a painted line alone.

</div>
<div class="cw-fact">

## Evidence and effectiveness

FHWA identifies planned road diets and similar retrofits of higher-speed roads as prime opportunities to add separated bike lanes, since the same width analysis that supports a lane diet or road diet also identifies the space available for a buffer and protected lane.<Citation index={2} />

</div>
<div class="cw-fact">

## Getting it built

Restriping-based, so it can move through the full construction spectrum starting from paint and flexible delineators at the demonstration or pilot stage, before the finished lane goes in: raised, or behind a continuous curb or concrete barrier. Paint and bendable posts are only a temporary step, because they don't stop a car. See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

</div>
<div class="cw-fact">

## Who can move this

Usually a city or county public works decision, achievable through routine restriping maintenance in many cases. See [Legal & Planning Mechanisms](/guide/legal-planning-mechanisms/).

</div>
</div>

## Related retrofit strategies

<div class="cw-links">

- [Protected bike lane retrofit via lane removal](/retrofits/corridor/protected-bike-lane-lane-removal/) <IdPill id="RFT-CDR-08" />
- [Protected bike lane retrofit via parking reduction](/retrofits/corridor/protected-bike-lane-parking-reduction/) <IdPill id="RFT-CDR-09" /> (the other two approaches to the same underlying goal, distinguished by where the recovered width comes from)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [AASHTO, *A Policy on Geometric Design of Highways and Streets* (Green Book), lane width criteria.](https://store.transportation.org/Item/PublicationDetail?ID=4127)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Federal Highway Administration, "Separated Bike Lanes," Bicycle and Pedestrian Program.](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/separated_bike_lanes/index.cfm)
