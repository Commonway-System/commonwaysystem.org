---
title: "Character Transect"
description: "A way to plan a long road that passes through different kinds of places: find where its surroundings change, then give each stretch the street that fits."
patternId: CDR-CTR-03
status: recommended
date: 2026-08-31
image: /patterns/cdr-ctr-03-character-transect.png
llms: "A way to plan a long road that passes through different kinds of places: find where its surroundings change, then give each stretch the street that fits. Where the gap between two towns is under about half a mile, keep the slower speed through it."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/cdr-ctr-03'
</script>

A way to plan a long road that passes through different kinds of places: find where its surroundings change, then give each stretch the street that fits.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

One road can be a highway at one end and a main street in the middle. Designed as one street from end to end, it fits only part of the way. Designed piece by piece with no overall plan, it changes without warning.

National and state guidance already works by stretch. The AASHTO *Green Book*, the main national manual for road design, expects each part of a road to follow its own surroundings, with transitions between them, as Florida's guide reports.<Citation index={1} />

This pattern says where the changes go. [Density Step-Down / Step-Up](/patterns/corridors/density-step-down-step-up/) <IdPill id="CDR-DSD-01" /> and [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/) <IdPill id="CDR-RTG-02" /> say how to build them.

## Key considerations

### The method

1. **Find the changes.** Walk or map the whole road, and mark where land use, buildings or the street network change.
2. **Name each stretch** by its density tier (see [Density Tiers](/guide/density-tiers/)) and by the job the street does there.
3. **Pick a pattern for each stretch,** such as [Rural Collector](/patterns/collectors/rural-collector/) <IdPill id="COL-FTM-02" />, [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/) <IdPill id="CDR-RTG-02" />, then [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" />.
4. **Design the changes between them** before designing any one stretch.

Florida does the first two steps on its state roads. A stretch there can be as short as two blocks, or over a mile where there are no blocks.<Citation index={2} />

A main street should not be a highway. Where a US or state highway already runs along one, this plan is a chance to find it another route: see [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" />.

### Short gaps

Where the gap between two towns or villages is under about half a mile, the slower speed carries through it. The figure is one state's advice: Florida suggests treating a short rural or conservation stretch like the more built-up place beside it, so speeds don't go up and straight back down.<Citation index={3} />

The gap needs slowing features too, not only a sign. The slower speed is not a reason to build on the land between.

### Where the idea comes from

- **The transect** sorts places into six zones, from wilderness to city center. It was made for zoning whole towns, not for planning one road.<Citation index={4} /> Florida notes that it has no match for a small rural town, and doesn't cover conventional suburbs.<Citation index={5} />
- ***Link and Place*,** a British method, rates each piece of a street twice: as a route, and as a place to be.<Citation index={6} />

### What the evidence shows

No study was found showing that planning a road this way changes crashes, speeds or how people travel. It is a planning method backed by practice.

## Related patterns

<div class="cw-links">

- [Density Step-Down / Step-Up](/patterns/corridors/density-step-down-step-up/) <IdPill id="CDR-DSD-01" /> (how the street changes at each point)
- [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/) <IdPill id="CDR-RTG-02" /> (the change at the edge of a town)
- [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> (the slowest stretch on many roads)
- [Scenic Highway / Byway](/patterns/arterials/scenic-highway-byway/) <IdPill id="ART-SCB-03" /> (rural roads that pass through villages)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Florida DOT, *Context Classification Guide* (2025), page 60, reporting Section 1.5.3 of the *Green Book*.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/webfiles/context-driven-network-design/context-classification-guide-2025a.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Florida DOT, *Context Classification Guide* (2025), page 39.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/webfiles/context-driven-network-design/context-classification-guide-2025a.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Florida DOT, *Context Classification Guide* (2025), page 57, "Target Speeds for Short C1-Natural Segments".](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/webfiles/context-driven-network-design/context-classification-guide-2025a.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Center for Applied Transect Studies, "The Transect," the model behind Duany Plater-Zyberk & Company's SmartCode (2003).](https://transect.org/transect.html)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [Florida DOT, *Context Classification Guide* (2025), page 46 and Table 6.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/webfiles/context-driven-network-design/context-classification-guide-2025a.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Jones, Boujenko and Marshall, *Link and Place: A Guide to Street Planning and Design* (2007).](https://www.semanticscholar.org/paper/Link-&-Place-A-guide-to-street-planning-and-design-Jones-Boujenko/58fd8fdf31e97674c45fa030d3f3504c2cf3a79e) The book was not read; the method was checked in [University College London's summary of it](https://impact.ref.ac.uk/CaseStudies/CaseStudy.aspx?Id=31109).
