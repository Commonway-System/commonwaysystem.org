---
title: "Density Step-Down / Step-Up"
description: "How a street changes, in width, speed and character, where the places along it change from one density tier to another."
patternId: CDR-DSD-01
status: recommended
date: 2026-08-31
image: /patterns/cdr-dsd-01-density-step-down-step-up.png
llms: "How a street changes, in width, speed and character, where the places along it change from one density tier to another. It covers the roadway, not zoning. Leaving town, a road adds no lanes, and its lanes widen only where the higher speed is posted."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/cdr-dsd-01'
</script>

How a street changes, in width, speed and character, where the places along it change from one density tier to another.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" />

The Overview illustration is based on a [photo by MuzikMachine](https://commons.wikimedia.org/wiki/File:Greenwood,_BC_20260914_105937.jpg), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A road that looks the same through farmland, suburbs and a town center tells drivers nothing about where they are. Drivers read a road and act on what it seems to ask for,<Citation index={1} /> so the road should change where the place changes.

This page is about the roadway. In zoning, "step-down" can mean lower buildings next to a lower-density area. That is a different subject.

## Key considerations

### Stepping up: into a denser place

Going from Rural toward Core, speeds come down, lanes get narrower, and space for walking, biking and trees grows. The street changes in stages: warn, slow, then hold the new speed with features that continue inside the denser place. A new sign alone is not a design change.

At the edge of a town, use [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/) <IdPill id="CDR-RTG-02" />. Its table gives the shortest slowing zone for each pair of speeds. That table covers rural roads entering towns. No source was found for the length of a speed change inside a town, such as from Suburban to Compact.

### Stepping down: out of town

Adding lanes or width on the way out invites speed before the town ends. So:

- **Lanes:** a road leaving town adds none.
- **Lane width:** lanes widen only where the higher speed is posted, to the width that speed calls for. [Default Arterial](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> has the widths.
- **The town street:** stays narrow to the last building or crossing.

Town features then end in this order:

1. Parking
2. Closely spaced trees and lights
3. Curbs

Walking and biking space carries on to the next place people go. The order is the Commonway System's own judgment.

### Short gaps between towns

Where the gap between two towns or villages is under about half a mile, the slower speed carries through it. [Character Transect](/patterns/corridors/character-transect/) <IdPill id="CDR-CTR-03" /> explains why.

### What the evidence shows

State practice supports designing by place. Florida gives state roads a different range of design speeds in each setting, such as 55 to 70 mph in rural areas and 25 to 45 mph in rural towns, and asks for a designed zone between them.<Citation index={2} /><Citation index={3} /> No study was found that tests changing a street from one density tier to the next. [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/) <IdPill id="CDR-RTG-02" /> has the speed and crash results for town edges, which are mixed.

## Related patterns

<div class="cw-links">

- [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/) <IdPill id="CDR-RTG-02" /> (the special case at the edge of a town)
- [Character Transect](/patterns/corridors/character-transect/) <IdPill id="CDR-CTR-03" /> (where along a road the changes belong)
- [Default Arterial](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (lane widths by speed)
- [Default Local](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (slowing features on Local streets)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Theeuwes, "Self-explaining roads: What does visual cognition tell us about designing safer roads?" *Cognitive Research: Principles and Implications* 6 (2021).](https://pmc.ncbi.nlm.nih.gov/articles/PMC8030273/) It builds on Theeuwes and Godthelp, "Self-explaining roads" (1995), which was not read.
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Florida DOT, *Context Classification Guide* (2025), Table 9, page 55.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/webfiles/context-driven-network-design/context-classification-guide-2025a.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Florida DOT, *FDOT Design Manual*, Section 202.4, "Transition Zones" (2022 edition).](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2022/2022fdm202speedmgmt.pdf)
