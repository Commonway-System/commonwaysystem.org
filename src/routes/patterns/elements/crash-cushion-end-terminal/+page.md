---
title: "Crash Cushion / End Terminal"
description: "A device at the end of a traffic barrier, or in front of a fixed object, that slows a vehicle gradually instead of stopping it all at once."
patternId: ELM-CCT-24
status: recommended
date: 2026-08-31
image: /patterns/elm-cct-24-crash-cushion.png
llms: "A device at the end of a traffic barrier, or in front of a fixed object, that slows a vehicle gradually instead of stopping it all at once. Used where an end inside the roadside clear zone can be hit head-on."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-cct-24'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A device at the end of a traffic barrier, or in front of a fixed object, that slows a vehicle gradually instead of stopping it all at once.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

The Overview illustration is based on a [photo by Verne Equinox](https://commons.wikimedia.org/wiki/File:FitchBarrels2008.jpg), used under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A bare barrier end can spear a vehicle, and a bridge pier or concrete wall end stops it dead. An end terminal (on a barrier) or a crash cushion (in front of an object) takes up the force more slowly.

## Key considerations

### Better no exposed end

Where the roadside allows, the barrier's end is buried in a cut slope, so there is nothing to hit end-on.<Citation index={1} />

### Where one is needed

Washington State requires a crash-tested terminal where a guardrail end is inside the clear zone (the strip kept free for errant vehicles) and can be hit head-on, counting traffic from both directions.<Citation index={1} /> Concrete ends get a buried end, a guardrail terminal or a cushion. A simple sloped concrete end is accepted outside the clear zone, on ends traffic can't strike head-on, or at 25 mph or less.<Citation index={2} />

New devices are tested to MASH, the national crash test manual.<Citation index={3} /> States keep lists of approved devices, and the lists change: Minnesota removed two terminal designs in 2017.<Citation index={4} /> The choice comes from the state's current list, matched to the speed and space at the site.

### Test results are not the whole story

A 2015 federal and state task force reviewed 161 severe or unusual crashes into one family of guardrail terminals. It found limits in side hits, shallow head-on hits and very high-energy hits, and problems from installation, repair and grading. It could not say how often these happen.<Citation index={5} />

### Repair

A damaged or badly repaired device may not work the next time, so hits need prompt inspection and repair.<Citation index={5} />

The cheapest cushions are usually destroyed by one hit. Washington wants a low-maintenance one at 25,000 vehicles a day or more, where more than one hit a year is expected, or in narrow gore points (the wedge where a ramp splits off).<Citation index={6} /> An Iowa study found cheaper, costlier-to-repair cushions the better value only below about 0.08 hits a year, or one in 12 years.<Citation index={7} />

## Related patterns

<div class="cw-links">

- [Traffic Barrier](/patterns/elements/traffic-barrier/) <IdPill id="ELM-TRB-23" /> (the barrier these finish)
- [Bollard](/patterns/elements/bollard/) <IdPill id="ELM-BOL-25" /> (posts for slow places)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1610, "Traffic Barriers," Section 1610.04(5), "Terminals and Anchors" (November 2026).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1610.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1610, "Traffic Barriers," Section 1610.06(3), "Concrete Barrier Terminals" (November 2026).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1610.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [American Association of State Highway and Transportation Officials, *Manual for Assessing Safety Hardware* (MASH), 2016.](https://store.transportation.org/item/publicationdetail/2707) The text is sold and was not read.
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Minnesota DOT, approved beam guardrail end terminals.](https://www.dot.state.mn.us/products/roadsafety/endtreatments.html)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [FHWA and AASHTO Joint Task Force on guardrail terminal crash analysis, report (2015).](https://www.fhwa.dot.gov/guardrailsafety/safetyanalysis/safetyanalysis.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1620, "Impact Attenuator Systems," Section 1620.03.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1620.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Iowa DOT research report on crash cushion selection criteria.](https://publications.iowa.gov/27261/1/Final%20Report_crash_cushion_selection_criteria_w_cvr.pdf)
