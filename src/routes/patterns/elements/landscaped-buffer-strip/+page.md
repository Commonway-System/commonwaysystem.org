---
title: "Landscaped Buffer Strip"
description: "A strip of planting between the roadway and the sidewalk that sets people walking back from traffic."
patternId: ELM-LBS-30
status: recommended
date: 2026-08-31
image: /patterns/elm-lbs-30-landscaped-buffer-strip.png
llms: "A strip of planting between the roadway and the sidewalk that sets people walking back from traffic. At least 4 ft wide, 6 ft for large trees."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-lbs-30'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A strip of planting between the roadway and the sidewalk that sets people walking back from traffic.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Walking right beside fast traffic is stressful. Washington State rates sidewalk stress from 1 (lowest) to 4. On a street with one lane each way and more than 3,000 vehicles a day, a sidewalk with a buffer stays at 2 even at 50 mph, while a sidewalk 8 ft wide with no buffer reaches 4.<Citation index={1} /> This is a rating method, not a count of crashes.

NACTO counts this as the buffer and street furniture part of a sidewalk.<Citation index={2} /> The strip also holds trees, signs, poles, benches and snow, and leaves room for a curb ramp at each crosswalk.<Citation index={3} /> Buffers can help people who are easily overwhelmed by noise and movement, such as some autistic people.<Citation index={3} />

## Key considerations

### Width

| Use | Width |
| --- | --- |
| Planted strip, normal minimum | 4 ft<Citation index={1} /> |
| Large trees | 6 ft<Citation index={4} /> |
| Existing street, with a written reason | 3 ft<Citation index={1} /> |

Where another rule sets a wider setback, such as bike crossings at side streets and driveways, that rule wins. FHWA prefers 4 to 6 ft for the strip that holds trees and street furniture.<Citation index={5} /> On busy downtown sidewalks, trees in [pits or trenches](/patterns/elements/tree-pit-tree-trench/) often replace the strip so people have room to walk.<Citation index={6} />

A 6 ft strip alone doesn't hold enough soil for large trees: with trees 30 ft apart and soil 3 ft deep, each gets about 540 cubic ft, against the 1,500 a large tree needs ([Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" />). Add soil under the sidewalk, widen the strip or plant smaller trees.

### Planting and sight lines

Keep plants at corners and driveways low enough to see over. Seattle holds them to 2 ft or less within 30 ft of an intersection, and keeps sight clear between 36 and 82 in within 10 ft of a driveway.<Citation index={6} /> Choose plants whose roots won't lift the sidewalk.<Citation index={1} />

### What the strip is not

A planted strip is not a barrier: it won't stop a car. No study was found of its effect on crashes or speed. Parked cars or a protected bike lane can also act as a buffer, but a painted bike lane or a shoulder does not.<Citation index={1} />

### Care and snow

Decide who waters, prunes and weeds before planting; Seattle puts this on the property owner.<Citation index={6} /> In snowy places, leave room to pile snow without blocking the sidewalk, and drain the meltwater so it doesn't freeze on the walk.<Citation index={1} />

Where the strip is meant to take in street runoff, see [Bioswale](/patterns/elements/bioswale/) <IdPill id="ELM-BIO-19" />.

## Related patterns

<div class="cw-links">

- [Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" />
- [Tree Pit / Tree Trench](/patterns/elements/tree-pit-tree-trench/) <IdPill id="ELM-TPT-29" /> (soil under paving)
- [Bioswale](/patterns/elements/bioswale/) <IdPill id="ELM-BIO-19" /> (a channel that moves and treats water)
- [Stormwater Planter](/patterns/elements/flow-through-planter/) <IdPill id="ELM-FTP-20" />
- [Pervious Strip](/patterns/elements/pervious-strip/) <IdPill id="ELM-PVS-21" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual*, Chapter 1510, "Pedestrian Facilities," Exhibits 1510-2 and 1510-3 and Section 1510.08.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Sidewalk Zones."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-zones/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, Section 7.2.3.1, "Buffer Zone."](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [City of Portland (Oregon), *Street Tree Planting Standards* (updated 2020), "Spacing requirements."](https://www.portland.gov/ppd/tree-permits/documents/street-tree-planting-standards/download)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), sidewalks, "Furnishing Zone."](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Seattle Streets Illustrated*, Section 3.7, "Street Trees."](https://streetsillustrated.seattle.gov/design-standards/street-trees)
