---
title: "Protected bike lane retrofit via lane removal"
description: "Installs a physically separated bike lane by removing an entire travel lane, the same underlying mechanism as a road diet, applied specifically to create bike facility space."
patternId: RFT-CDR-08
date: 2026-09-03
image: /patterns/rft-cdr-08-protected-bike-lane-lane-removal.png
llms: "Installs a physically separated bike lane by removing an entire travel lane, effectively a road diet whose primary purpose is the bike lane it creates, following the same volume thresholds as a standard road diet."
---

<script>
  import viewerData from '$lib/data/street-configs/rft-cdr-08'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Installs a physically separated bike lane by removing an entire travel lane, the same underlying mechanism as a road diet, applied specifically to create bike facility space.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" retrofit />

The Overview illustration is based on a [photo by David Wilson](https://commons.wikimedia.org/wiki/File:20130818_23_Bicycle_Lane,_Evanston,_Illinois.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

## Overview

Where narrowing lanes alone doesn't recover enough width for a genuine protected facility, removing a full travel lane does. This is effectively a road diet whose primary purpose, rather than a secondary benefit, is the bike lane it creates. AASHTO recommends this approach specifically where a corridor's traffic volume can absorb the reduced through capacity.

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

<div class="cw-links">

- [Bike Highway](/patterns/collectors/bike-highway/) <IdPill id="COL-BHG-04" />
- [Default (No Parking, No Direct Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> with [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />

</div>

<div class="cw-facts">
<div class="cw-fact">

## Applicability and thresholds

Follows the same volume thresholds as a standard road diet, since removing a lane carries the same through-capacity implications regardless of what the recovered space becomes. Most viable below roughly 19,000 to 25,000 vehicles per day.

</div>
<div class="cw-fact">

## Evidence and effectiveness

FHWA reports crash reductions of up to 29 percent on road diet conversions generally; where the recovered lane specifically becomes a protected bike lane, the same crash-reduction mechanism applies alongside the added bicycling safety benefit of physical separation from traffic.<Citation index={1} /><Citation index={2} />

</div>
<div class="cw-fact">

## Getting it built

Can move through the construction spectrum the same way a standard road diet does, restriping first. Paint and bendable posts can come next, but only as a temporary step: they mark the edge and don't stop a car. The finished lane is raised, or sits behind a continuous curb or concrete barrier, with a crash-tested barrier on faster or truck-heavy streets. This is the Commonway System's own rule; [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> covers it in full. See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

</div>
<div class="cw-fact">

## Who can move this

Usually a city or county transportation department decision, following the same approval path as a standard road diet. See [Legal & Planning Mechanisms](/guide/legal-planning-mechanisms/).

</div>
</div>

## Related retrofit strategies

<div class="cw-links">

- [Protected bike lane retrofit via lane-width reallocation](/retrofits/corridor/protected-bike-lane-width-reallocation/) <IdPill id="RFT-CDR-07" />
- [Protected bike lane retrofit via parking reduction](/retrofits/corridor/protected-bike-lane-parking-reduction/) <IdPill id="RFT-CDR-09" /> (the other two approaches to the same underlying goal, distinguished by where the recovered width comes from)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Transportation Policy Research, Texas A&M Transportation Institute, "Bicycle Lanes." AASHTO-recommended retrofit approaches without widening the road.](https://policy.tti.tamu.edu/strategy/bicycle-lanes)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Federal Highway Administration, "Road Diets (Roadway Reconfiguration)," Proven Safety Countermeasures, FHWA-SA-12-013.](https://highways.dot.gov/safety/proven-safety-countermeasures/road-diets-roadway-reconfiguration)
