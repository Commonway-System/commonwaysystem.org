---
title: "Sharrow"
description: "A bike symbol with two arrows painted in an ordinary travel lane, showing that people biking share the lane and about where to ride."
patternId: ELM-SHR-39
status: avoid
date: 2026-08-31
image: /patterns/elm-shr-39-sharrow.jpeg
llms: "A bike symbol with two arrows painted in an ordinary travel lane, showing that people biking share the lane and about where to ride. It is not a bike lane; the one exception is guidance on a finished bicycle boulevard."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-shr-39'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A bike symbol with two arrows painted in an ordinary travel lane, showing that people biking share the lane and about where to ride.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A sharrow (the federal name is shared-lane marking) adds no space and no protection. It is often painted where a bike lane did not fit. This page is here so a sharrow is not mistaken for one.

## Key considerations

### Avoid as a stand-in

Do not use a sharrow in place of a bike lane. A sharrow never counts as bike infrastructure in a town's totals. Washington State likewise says a sharrow used alone is not a dedicated bike facility.<Citation index={1} />

No safety benefit is established:

- In Chicago, areas where sharrows were the only bike treatment added from 2011 to 2014 had the largest rise in injury rates, dooring included. The study compares areas, not streets, so it can't show the markings caused it.<Citation index={2} />
- A Toronto and Vancouver study, which grouped sharrows with shared bus lanes, found no clear effect either way.<Citation index={3} />

Behavior does shift a little. On a busy four-lane street in Cambridge, Massachusetts, more passes were rated safe (98%, up from 94%) and fewer car doors opened beside passing riders, but fewer riders took the middle of the lane (8%, down from 13%).<Citation index={4} />

### The one exception

On a finished [Bicycle Boulevard](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> that meets its own speed and traffic limits, the symbol can mark the route:

- Near the center of the lane, every 100 to 250 ft.<Citation index={5} />
- With its center at least 12 ft from the curb beside parked cars.<Citation index={6} />

### Federal limits

The markings should not be used on roads posted 40 mph or more. They are never used in bike lanes, on shoulders, in turn boxes or bike boxes, or on separated bikeways and paths, and never on a green background.<Citation index={6} />

## Related patterns

<div class="cw-links">

- [Bicycle Boulevard / Neighborhood Greenway](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> (the one place this publication uses it)
- [Conventional Bike Lane](/patterns/elements/conventional-bike-lane/) <IdPill id="ELM-CBL-34" /> (a marked space of its own)
- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> (what a busy street needs)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01, Section 1520.07(2), "Shared-Lane Markings."](https://wsdot.wa.gov/publications/manuals/fulltext/M22-01/1520.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Ferenchak, N.N. and Marshall, W.E. (2019), "Advancing Healthy Cities Through Safer Cycling: An Examination of Shared Lane Markings," *International Journal of Transportation Science and Technology* 8(2).](https://www.sciencedirect.com/science/article/pii/S2046043018300583) Only the abstract was read.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Teschke, K. et al. (2012), "Route Infrastructure and the Risk of Injuries to Bicyclists: A Case-Crossover Study," *American Journal of Public Health* 102(12).](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333/)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [FHWA, *Evaluation of Shared Lane Markings*, FHWA-HRT-10-041 (2010), Chapter 4, Cambridge, Massachusetts.](https://www.fhwa.dot.gov/publications/research/safety/pedbike/10041/004.cfm)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Bike Boulevards."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/bikeways-on-low-speed-low-volume-streets/bike-boulevards/)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9E.09, "Shared-Lane Marking."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
