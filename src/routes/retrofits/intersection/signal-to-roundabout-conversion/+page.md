---
title: "Signal-to-roundabout conversion"
description: "Replaces an existing signalized intersection with a roundabout, removing signal equipment and phasing entirely in favor of continuous yield-controlled circulation."
patternId: RFT-INT-01
date: 2026-09-03
image: /patterns/rft-int-01-signal-to-roundabout-conversion.png
llms: "Replaces an existing signalized intersection with a roundabout, removing signal equipment and phasing in favor of continuous yield-controlled circulation, the concrete mechanism behind CS's roundabouts-first philosophy."
---

<script>
  import viewerData from '$lib/data/street-configs/rft-int-01'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Replaces an existing signalized intersection with a roundabout, removing signal equipment and phasing entirely in favor of continuous yield-controlled circulation.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" retrofit />

## Overview

A signal manages conflict by separating movements in time; a roundabout manages it by separating movements in space, requiring every entering vehicle to yield to circulating traffic rather than wait for a green phase. This retrofit is the most direct route between Signal and the Commonway System's own default intersection control, and is the concrete mechanism behind the System's broader roundabouts-first philosophy.

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

<div class="cw-links">

- [Roundabout (Single/Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" />
- [Turbo-Roundabout](/patterns/intersections/turbo-roundabout/) <IdPill id="INT-TRB-02" /> (where two Arterials meet and more than 25,000 vehicles a day pass through)

</div>

<div class="cw-facts">
<div class="cw-fact">

## Applicability and thresholds

Fits most intersections with signals where two Collector or Arterial streets meet. The most common limits are land and the effect on the properties beside it.<Citation index={3} />

One lane is the default. Its planning limit is about 25,000 vehicles a day through the intersection.<Citation index={4} /> Two or more lanes, turbo-roundabouts included, need written reasons, and a crossing on every leg that is raised, has a flashing beacon and has a refuge island. Never add a red light. Above 25,000 vehicles a day where two Arterials meet, start from a [turbo-roundabout](/patterns/intersections/turbo-roundabout/).

These intersections are not converted by default:

- **Transit or rail through the middle.** A line in its own lanes or tracks needs a signal.
- **A tight downtown corner** on a [Downtown Thoroughfare](/patterns/collectors/downtown-thoroughfare/), where even a mini-roundabout won't fit.
- **Coordinated signals on a major Arterial,** meaning more than 25,000 vehicles a day. They may stay. On a Collector or smaller Arterial, they should probably become roundabouts.

A signal that stays is rebuilt as a [protected intersection](/patterns/intersections/protected-intersection/). An all-way stop that already works well is also left alone.

</div>
<div class="cw-fact">

## Evidence and effectiveness

Across 44 studies, replacing another kind of intersection with a roundabout cut fatal crashes by about 65% and injury crashes by about 40%.<Citation index={5} /> At 24 American intersections, injury crashes fell 76%.<Citation index={6} /> A US study by the Insurance Institute for Highway Safety found about 20% fewer crashes of all kinds.<Citation index={2} /> These results cover stop signs as well as signals, so a signal's own result may differ. The Federal Highway Administration lists roundabouts as a proven safety countermeasure.<Citation index={1} />

</div>
<div class="cw-fact">

## Getting it built

Cannot be meaningfully piloted or demonstrated. A roundabout requires real construction, new pavement, curbs, and central island, to exist at all; there's no reversible, low-cost version of this conversion. This strategy effectively starts at Permanent on the construction spectrum. See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

An Intersection Control Evaluation is standard practice before this conversion, comparing the roundabout against retaining or upgrading the signal using the same safety and operational data. See [Decision & Evaluation Processes](/guide/decision-evaluation-processes/).

</div>
<div class="cw-fact">

## Who can move this

Typically a city, county, or state DOT capital project, given the construction scope and cost. Right-of-way needs may bring in acquisition or easement tools. See [Legal & Planning Mechanisms](/guide/legal-planning-mechanisms/) and [Funding & Financing Mechanisms](/guide/funding-financing-mechanisms/).

</div>
</div>

## Related retrofit strategies

None currently cataloged.

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Federal Highway Administration, "Roundabouts," Intersection Safety.](https://highways.dot.gov/safety/proven-safety-countermeasures/roundabouts)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Persaud, B. et al., "Safety Effect of Roundabout Conversions in the United States: Empirical Bayes Observational Before-After Study," Insurance Institute for Highway Safety, 2001.](https://journals.sagepub.com/doi/abs/10.3141/1751-01)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Rodegerdts, L. et al., *Roundabouts: An Informational Guide*, 2nd ed., NCHRP Report 672, Transportation Research Board, 2010.](https://nap.nationalacademies.org/catalog/22914/roundabouts-an-informational-guide-second-edition)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Missouri Department of Transportation, *Engineering Policy Guide*, 905.3, "Transportation Impact Analysis" (the same planning figures, stated as total daily traffic entering from all legs).](https://epg.modot.org/index.php/905.3_Transportation_Impact_Analysis)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Elvik, R., "Road safety effects of roundabouts: A meta-analysis" (2017), in the CMF Clearinghouse.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=510) Only the abstract was read.
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Retting, R. et al., "Crash and injury reduction following installation of roundabouts in the United States," *American Journal of Public Health* (2001).](https://www.iihs.org/topics/bibliography/ref/1248) Only the abstract was read.
