---
title: "Tree Pit / Tree Trench"
description: "The soil space under and around a street tree in a sidewalk, either a pit for one tree or a trench shared by several."
patternId: ELM-TPT-29
status: recommended
date: 2026-08-31
image: /patterns/elm-tpt-29-tree-pit-tree-trench.png
llms: "The soil space under and around a street tree in a sidewalk, either a pit for one tree or a trench shared by several. A shared trench, or soil under the sidewalk, wherever a single pit can't hold enough."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-tpt-29'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The soil space under and around a street tree in a sidewalk, either a pit for one tree or a trench shared by several.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A tree in a sidewalk can reach only the soil it is given. A small pit walled in by packed ground under the paving often can't store enough water for a full-grown tree.<Citation index={1} />

## Key considerations

### Pit, trench or soil under the paving

How much soil each tree needs is set on [Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" />: about 600, 1,000 or 1,500 cubic ft for a small, medium or large tree, and never under 500.

- **Open planted strip:** the simplest choice where there is room. See [Landscaped Buffer Strip](/patterns/elements/landscaped-buffer-strip/) <IdPill id="ELM-LBS-30" />.
- **Single pit:** where the pit and the soil around it can hold enough.
- **Shared trench, or soil under the sidewalk:** wherever a single pit can't hold enough. For several trees, the EPA suggests a continuous trench at least 8 ft wide and 3 ft deep.<Citation index={2} />

A trench is a way to fit in more soil. No study read for this page shows that trees do better in a trench than in a pit with the same soil. In a New York City survey of young trees, those in continuous pits survived less often than those in single sidewalk cutouts (67% against 73%), and soil volume was not measured.<Citation index={3} />

### Holding up the sidewalk

Soil packed hard enough to carry paving is poor for roots. Two ways around this:<Citation index={2} />

- **Suspended pavement or soil cells:** the sidewalk rests on a structure, and loose soil sits inside it.
- **Structural soil:** gravel and clay loam. The gravel carries the load, and roots grow in the gaps. It holds much less usable soil: Seattle counts four times the volume to match soil cells.<Citation index={4} />

In a small 14-month trial under concrete, suspended pavement over loose soil gave the best growth and health of the five treatments tested.<Citation index={5} />

### The opening at the surface

| Part | Dimension |
| --- | --- |
| Smallest pit opening | 4 by 6 ft<Citation index={6} /> |
| Preferred opening | 6 by 10 ft in Portland<Citation index={6} /> |
| Soil surface | 2 in below the sidewalk in Seattle<Citation index={4} /> |
| Openings in a grate | 1/2 in or less, long slots across the direction of travel<Citation index={7} /><Citation index={8} /> |

### Metal grates

Metal grates are allowed where walking space is tight, within the opening limit above, and discouraged for trees whose trunks will grow large. The Commonway System's order of choice is:

1. An open planted or mulched bed.
2. Paving that drains.
3. A grate with rings that can be removed as the trunk grows, and someone named to check it.

A grate left alone can strangle the trunk. Portland says grates should generally not be used,<Citation index={6} /> and Seattle allows them but does not recommend them.<Citation index={4} /> A grate doesn't count toward the street's clear walking width. That rule and the order above are the Commonway System's own. No study of injuries or tree deaths from grates was found.

### Water and utilities

Trees can use runoff from the street, but not standing water for long. Where water is sent into a pit or trench, give it an overflow or an underdrain.<Citation index={2} /> Plan around buried utilities early; soil and pipes can share space if the pipes are protected.<Citation index={2} />

## Related patterns

<div class="cw-links">

- [Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" /> (soil volumes and species)
- [Landscaped Buffer Strip](/patterns/elements/landscaped-buffer-strip/) <IdPill id="ELM-LBS-30" /> (the open alternative)
- [Stormwater Planter](/patterns/elements/flow-through-planter/) <IdPill id="ELM-FTP-20" /> (planting built to treat runoff)
- [Pervious Pavement](/patterns/elements/pervious-pavement/) <IdPill id="ELM-PVP-22" /> (paving that drains)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [J. Lindsey and N. Bassuk, "Specifying Soil Volumes to Meet the Water Needs of Mature Urban Street Trees and Trees in Containers," *Journal of Arboriculture* 17(6) (1991).](https://auf.isa-arbor.com/content/17/6/141)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [U.S. EPA, *Stormwater Trees Technical Memorandum*.](https://19january2021snapshot.epa.gov/sites/static/files/2016-11/documents/final_stormwater_trees_technical_memo_508.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Lu et al., "Biological, social, and urban design factors affecting young street tree mortality in New York City," *Cities and the Environment* 3(1) (2010).](https://research.fs.usda.gov/download/treesearch/37294.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Seattle Streets Illustrated*, Section 3.7, "Street Trees."](https://streetsillustrated.seattle.gov/design-standards/street-trees)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Smiley et al., *Arboriculture & Urban Forestry* 32(4) (2006), a comparison of soil treatments under pavement.](https://auf.isa-arbor.com/content/32/4/164) Only the abstract was read.
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [City of Portland (Oregon), *Street Tree Planting Standards* (updated 2020), "Cutouts" and "Tree Grates."](https://www.portland.gov/ppd/tree-permits/documents/street-tree-planting-standards/download)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R302.6.3, "Horizontal Openings."](https://www.access-board.gov/prowag/complete.html)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Section 302.3, "Openings."](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
