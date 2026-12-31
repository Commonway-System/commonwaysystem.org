---
title: "Green Pavement / Conflict Marking"
description: "Colored paving, usually green, that marks where people biking cross paths with turning or crossing cars."
patternId: ELM-GPM-38
status: recommended
image: /patterns/elm-gpm-38-green-pavement-conflict-marking.png
date: 2026-08-31
llms: "Colored paving, usually green, that marks where people biking cross paths with turning or crossing cars. A visibility aid, not protection."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-gpm-38'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Colored paving, usually green, that marks where people biking cross paths with turning or crossing cars.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Where cars turn across a bike lane or weave over it, color helps both sides see where the bikes go. It is a visibility aid, not protection.

The safety evidence is weak. Florida's review of earlier studies found no measured drop in crashes, though riders behaved in more predictable ways and people felt safer.<Citation index={1} /> In Copenhagen, one colored crossing at an intersection went with fewer crashes, but intersections with four colored crossings did worse (those crossings were blue).<Citation index={2} /> A Dutch study found more bike crashes at crossings painted red, though dangerous places may have been painted first.<Citation index={3} />

## Key considerations

### Where the color goes

The Commonway System puts green at conflict points, not along whole lanes:

- Driveways
- Where a turn lane makes drivers cross the bike lane
- Bike crossings through intersections
- [Bike boxes](/patterns/elements/bike-box/) <IdPill id="ELM-BKB-42" /> and [two-stage turn boxes](/patterns/elements/two-stage-turn-queue-box/) <IdPill id="ELM-TSQ-43" />

That is the Commonway System's own choice. The federal manual allows green along a whole lane or only part of it.<Citation index={4} />

The bike symbol and label always stay with the color, so color never carries the meaning alone.

### Federal rules

- Green is only for bike lanes, their extensions through intersections and turn-lane weaves, two-stage turn boxes, bike boxes and the background of bike detector symbols.<Citation index={4} />
- It never goes in a crosswalk, under a [sharrow](/patterns/elements/sharrow/) <IdPill id="ELM-SHR-39" /> or in place of the required markings.<Citation index={4} />
- Along a dotted line, green fills only the dashed pattern.<Citation index={4} />

NACTO shows green as optional, high-friction surfacing for 20 to 50 ft at conflicts, and solid green across driveways.<Citation index={5} /><Citation index={6} />

### Material and wear

The surface needs grip when wet. Florida's green lanes met its friction requirement and changed little after a year.<Citation index={1} /> Ordinary waterborne paint lasts six months to two years. Other materials last longer and cost more.<Citation index={7} />

### In drawings

Commonway and US designs are drawn green. Dutch designs are drawn red, the Dutch convention.

## Related patterns

<div class="cw-links">

- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />
- [Buffered Bike Lane](/patterns/elements/buffered-bike-lane/) <IdPill id="ELM-BBL-35" />
- [Conventional Bike Lane](/patterns/elements/conventional-bike-lane/) <IdPill id="ELM-CBL-34" /> (lanes this marking supports where they are crossed)
- [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" /> (separation where color alone is not enough)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Florida DOT, friction evaluation of green colored bike lanes, report 17-581, including its review of earlier studies.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/content/materials/administration/resources/library/publications/researchreports/pavement/17-581.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Reynolds, C.C.O. et al. (2009), "The impact of transportation infrastructure on bicycling injuries and crashes: a review of the literature," *Environmental Health* 8:47, reporting Jensen (2008).](https://pmc.ncbi.nlm.nih.gov/articles/PMC2776010/) The Copenhagen study was not read.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, countermeasure 4036: Schepers et al. (2011), red bicycle crossings at unsignalized priority intersections, Netherlands.](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=4036) The original study was not read.
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 3H.06, "Green-Colored Pavement for Bicycle Facilities."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Designing Protected Bike Lanes."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/designing-protected-bike-lanes/)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Paths."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/paths/)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Oklahoma DOT, Materials Division, *Colored Pavement for Bicycle Facilities* (2016).](https://www.odot.org/materials/tech-reports/20160812_BIKE_LANE.pdf)
