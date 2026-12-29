---
title: Continuous Sidewalk / Raised Junction
description: The Commonway System's default where a quiet, narrow, slow Local street meets a Collector, keeping the sidewalk and bike path uninterrupted across the junction.
patternId: INT-CSJ-06
status: recommended
date: 2026-08-29
image: /patterns/int-csj-06-continuous-sidewalk-raised-junction.png
llms: The Commonway System's default where a quiet Local street (about 1,000 vehicles a day or fewer, one lane each way at most, 20 mph or less) meets a Collector. Busier side streets get a raised crossing that still looks like road. On a continuous sidewalk the sidewalk and bike path stay uninterrupted and the roadway ramps up to meet them.
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A junction where the sidewalk and bike path continue across the intersection at a consistent grade, and the roadway ramps up to meet them rather than the reverse. Dutch terminology;<Citation index={1} /> carries an implicit yield to pedestrians and cyclists crossing.

<PatternViewer image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case, thinning for the same reason as Bicycle Boulevard: a disconnected, cul-de-sac-heavy grid gives it fewer places to apply. Undeveloped and Rural are unlikely pairings.

</div>

## Design notes

This is the Commonway System's default where a Local street meets a Collector, as long as the Local street is quiet (about 1,000 vehicles a day or fewer), narrow (no more than one lane each way) and slow (20 mph or less). It gives priority to people walking and biking at the exact point where a slower street meets a faster one. On a busier side street, use a raised crossing instead: level with the sidewalk, but still looking like road. Either way, tactile warning strips tell blind people where the street begins.

## Related patterns

<div class="cw-links">

- [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (the quiet side street this pattern crosses)
- [Bicycle Boulevard / Neighborhood Greenway](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> (explicitly named on this page as thinning for the same connectivity reason)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [CROW Platform for Transport, Infrastructure and Public Space, *Road Safety Manual* / *Design Manual for Bicycle Traffic*.](https://www.crow.nl/Onderwerpen/verkeer-en-vervoer/)
