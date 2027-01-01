---
title: "Transit priority lane retrofit"
description: "Converts an existing general travel lane or on-street parking lane into a lane dedicated to bus travel, curbside or center-running."
patternId: RFT-CDR-06
date: 2026-09-03
image: /patterns/rft-cdr-06-transit-priority-lane-retrofit.png
llms: "Converts an existing general travel lane or on-street parking lane into a lane dedicated to bus travel, curbside or center-running, removing the mixed-traffic conflict that erodes transit reliability."
---

<script>
  import viewerData from '$lib/data/street-configs/rft-cdr-06'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Converts an existing general travel lane or on-street parking lane into a lane dedicated to bus travel, curbside or center-running.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" retrofit />

The Overview illustration is based on a [photo by the Metropolitan Transportation Authority of the State of New York](https://commons.wikimedia.org/wiki/File:MTA_and_NYCDOT_Announce_2.7_Miles_of_New_Bus_Lanes_on_149_St_%2850442241602%29.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

## Overview

On a bus route with frequent service and heavy congestion, buses stuck in general traffic lose the reliability advantage that makes transit competitive with driving. Dedicating a lane to buses, marked with red paint and "Bus Only" signage in most U.S. applications, removes that conflict. The lane can run curbside, offset from the curb to preserve a parking or loading lane, or along the center median on a wider corridor.<Citation index={2} />

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

<div class="cw-links">

- [Local Transit](/patterns/local-streets/local-transit/) <IdPill id="LOC-LTR-10" />
- [Collector Transit](/patterns/collectors/collector-transit/) <IdPill id="COL-CTR-05" />
- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" />
- [Bus Lane](/patterns/elements/bus-lane/) <IdPill id="ELM-BSL-47" /> (the lane itself)

</div>

<div class="cw-facts">
<div class="cw-fact">

## Applicability and thresholds

Fits streets with frequent buses that lose measurable time in traffic.

On an Arterial, center lanes come first. Side lanes are the exception: along a park, waterfront or rail line with few driveways, or as a first step before a center rebuild. Never run a transit lane against the traffic. The safety gain comes with the median, shorter crossings and fewer left turns, not from the center position itself. See [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" />.

On a Local or Collector street, a lane beside the curb works where driveways and deliveries are few.

A bus lane right against a curb is 12 ft wide, on any street; elsewhere 11 ft is normal. See [Bus Lane](/patterns/elements/bus-lane/) <IdPill id="ELM-BSL-47" />.

</div>
<div class="cw-fact">

## Evidence and effectiveness

Agencies implementing dedicated and business-access-and-transit lanes report improved bus speed and schedule reliability, with the effect scaling with how much of the corridor's delay was previously caused by mixed-traffic conflict rather than signal timing or stop dwell time.<Citation index={1} /><Citation index={3} />

</div>
<div class="cw-fact">

## Getting it built

Frequently piloted with temporary cones, signage, and paint before permanent installation, since testing the lane's effect on both bus reliability and general traffic before committing to red paint and enforcement infrastructure is common practice. See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

</div>
<div class="cw-fact">

## Who can move this

Typically a joint decision between the transit agency and the city or county transportation department, since the lane affects both bus operations and general traffic capacity. See [Legal & Planning Mechanisms](/guide/legal-planning-mechanisms/).

</div>
</div>

## Related retrofit strategies

<div class="cw-links">

- [Parking-lane reallocation](/retrofits/corridor/parking-lane-reallocation/) <IdPill id="RFT-CDR-05" /> (the underlying mechanism when the transit lane replaces parking rather than a travel lane)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Nelson\Nygaard, "Better Bus Transit Priority Toolkit," prepared for TriMet, March 2024.](https://trimet.org/betterbusprogram/pdf/better-bus-toolkit.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO Urban Street Design Guide, "Transit Corridor," Transit Streets section.](https://nacto.org/publication/urban-street-design-guide/streets/transit-corridor/)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Federal Transit Administration, "Bus Lanes."](https://www.transit.dot.gov/research-innovation/bus-lanes)
