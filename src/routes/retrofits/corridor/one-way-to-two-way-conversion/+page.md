---
title: "One-way to two-way conversion"
description: "Converts a one-way street back to two-way operation, typically reducing lane width and count in the process."
patternId: RFT-CDR-04
date: 2026-09-03
image: /patterns/rft-cdr-04-one-way-to-two-way-conversion.png
llms: "Converts a one-way street back to two-way operation, typically reducing lane width and count, slowing traffic and restoring each direction's visibility to passing traffic."
---

<script>
  import viewerData from '$lib/data/street-configs/rft-cdr-04'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Converts a one-way street back to two-way operation, typically reducing lane width and count in the process.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" retrofit />

The Overview illustration is based on a [photo by Chad Johnson](https://commons.wikimedia.org/wiki/File:Bisbee,_Arizona_mainstreet.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

## Overview

Many one-way streets were converted from an original two-way configuration in the mid 20th century, aimed at speeding vehicle throughput through downtowns. Converting back to two-way slows traffic (one-way streets tend to have higher speeds<Citation index={4} />) and lets people reach shops and homes from both directions.

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

<div class="cw-links">

- [Default (No Parking, No Direct Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" />
- [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" />
- [Downtown Thoroughfare](/patterns/collectors/downtown-thoroughfare/) <IdPill id="COL-DTH-07" />

</div>

<div class="cw-facts">
<div class="cw-fact">

## Applicability and thresholds

Most commonly applied to downtown one-way pairs originally converted for vehicle throughput. A feasibility study is typically warranted first,<Citation index={1} /> since delivery access, transit routing, and turn restrictions all need re-evaluation under two-way operation.

</div>
<div class="cw-fact">

## Evidence and effectiveness

The best-known result is one city. In Louisville, Kentucky, two one-way streets went back to two-way in 2011. Crashes there fell by about 49 percent and crime by 23 percent, while on two nearby streets that stayed one-way crashes rose 10 percent and crime 3 percent.<Citation index={2} /><Citation index={3} /><Citation index={5} /> Two streets are too few to promise the same elsewhere.

The wider evidence is mixed. A federal guide says changing a street to one-way generally reduces pedestrian crashes, because people crossing look one way.<Citation index={4} /> So the case for two-way is slower traffic and easier access, not a proven drop in crashes. No US study measuring speeds before and after a conversion was found. See [One-Way Street](/patterns/arterials/one-way-street/) <IdPill id="ART-OWS-06" />.

</div>
<div class="cw-fact">

## Getting it built

Two-way conversion is harder to pilot informally than a simple road diet, since it typically requires new signal phasing, new signage, and turn-restriction changes at every intersection along the corridor. A quick-build stage using temporary signage and striping is more realistic than a short demonstration. See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

An Intersection Control Evaluation is commonly warranted at each affected intersection, since signal phasing and turn movements change substantially. See [Decision & Evaluation Processes](/guide/decision-evaluation-processes/).

</div>
<div class="cw-fact">

## Who can move this

A city council or transportation department decision, often requiring coordination across multiple city departments (signals, signage, parking) given the corridor-wide scope of the change. See [Legal & Planning Mechanisms](/guide/legal-planning-mechanisms/).

</div>
</div>

## Related retrofit strategies

None currently cataloged.

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Ayres Associates, "One-Way or the Other? Two-Way Traffic Conversion Requires Study."](https://www.ayresassociates.com/one-way-or-the-other-two-way-traffic-conversion-requires-study/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> ["Student Corner: The State of the Debate: Two-Way Street Conversion," Community and Economic Development, UNC School of Government.](https://ced.sog.unc.edu/2018/12/06/the-state-of-the-debate-two-way-street-conversion/) The page could not be opened to recheck it.
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Steuteville, R., "Cities Benefit from Restoring Two-Way Traffic," Congress for the New Urbanism.](https://www.cnu.org/publicsquare/2019/07/09/cities-benefit-one-way-two-way-conversions)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [FHWA, *PEDSAFE: Pedestrian Safety Guide and Countermeasure Selection System* (2004), Chapter 5, page 66, from a regional agency's copy.](https://www.r2ctpo.org/wp-content/uploads/pedsafe_ch5.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Riggs, W. and Gilderbloom, J., "Two-Way Street Conversion: Evidence of Increased Livability in Louisville," *Journal of Planning Education and Research* 36(1), 2016.](https://www.urbanismnext.org/resources/two-way-street-conversion-evidence-of-increased-livability-in-louisville) Only the abstract was read.
