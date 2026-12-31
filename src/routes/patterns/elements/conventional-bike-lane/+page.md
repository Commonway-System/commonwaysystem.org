---
title: "Conventional Bike Lane"
description: "A bike lane marked on the roadway with a painted line and bike symbols, with nothing physical between it and traffic."
patternId: ELM-CBL-34
status: situational
date: 2026-08-31
image: /patterns/elm-cbl-34-conventional-bike-lane.png
llms: "A bike lane marked on the roadway with a painted line and bike symbols, with nothing physical between it and traffic. On a new or rebuilt street it is not enough; on an existing street it is a temporary step up to 25 mph and 3,000 vehicles a day."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-cbl-34'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A bike lane marked on the roadway with a painted line and bike symbols, with nothing physical between it and traffic.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A painted lane gives people biking their own marked space, so drivers and riders know where to expect each other. It is cheap and quick, and it is only paint.

The evidence is mixed. In a study of emergency room patients in three US cities, painted lanes went with lower odds of a crash or fall than a major road with no bike lane (odds ratio 0.53).<Citation index={1} /> In Vancouver, police records showed more deaths and serious injuries to all road users where painted lanes were added, a result at the edge of chance with rough data on ridership.<Citation index={2} /> On 31 mph (50 km/h) Amsterdam streets, painted lanes had far more bike crashes than separated tracks.<Citation index={3} />

## Key considerations

### Where it fits

On a new or rebuilt street, a painted bike lane, buffered or not, is never enough. On an existing street it is only a temporary step toward [protected lanes](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />, up to 25 mph and 3,000 vehicles a day. This is the Commonway System's own rule. Rural road shoulders are a separate matter, covered on [Rural Collector](/patterns/collectors/rural-collector/) <IdPill id="COL-FTM-02" />.

Other guides are looser. NACTO says to consider a painted lane under 25 mph or up to 8,000 vehicles a day, but rates it suitable for all ages only at 20 mph or less, 3,000 vehicles a day or less and little curbside activity.<Citation index={4} /> FHWA's chart allows it up to about 30 mph and 6,000 vehicles a day.<Citation index={5} />

The Dutch guide for 19 mph (30 km/h) through streets uses red bike lanes as the default, or an existing separate track.<Citation index={6} />

### Width

| Part | Dimension |
| --- | --- |
| Lane, preferred (NACTO) | 6 to 7 ft, not counting the gutter<Citation index={4} /> |
| Lane, minimum (Washington State) | 5 ft<Citation index={7} /> |
| Washington State minimum above 30 mph beside parking or with heavier traffic | 6 ft<Citation index={7} /> |
| Dutch GOW30 lane | 7.2 ft (2.2 m) ideal, 5.6 ft (1.7 m) minimum<Citation index={6} /> |

Beside parking, a narrow lane can put riders where car doors open. Door crashes are typically 5 to 10% of urban bike crashes, mostly in shared lanes.<Citation index={5} /> The [protected lane](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> page covers doors, sweeping and snow.

### Markings

The line comes with a bike symbol or word marking. Shared-lane markings never go inside a bike lane.<Citation index={8} /> A bike lane does not run inside the circle of a roundabout without signals.<Citation index={9} />

## Related patterns

<div class="cw-links">

- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> (what a painted lane should become)
- [Buffered Bike Lane](/patterns/elements/buffered-bike-lane/) <IdPill id="ELM-BBL-35" /> (the same lane with extra painted space)
- [Sharrow](/patterns/elements/sharrow/) <IdPill id="ELM-SHR-39" /> (a marking, not a bike lane)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Cicchino, J.B. et al. (2020), "Not all protected bike lanes are the same," *Accident Analysis & Prevention* 141.](https://pubmed.ncbi.nlm.nih.gov/32388015/) Only the abstract was read.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Batomen, B. et al. (2026), "Pedaling towards safer streets: evaluating the impact of cycling infrastructure on road safety," *Accident Analysis & Prevention* 225.](https://pubmed.ncbi.nlm.nih.gov/41232206/) Only the abstract was read.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Van Petegem, J.H., Schepers, P. and Wijlhuizen, G.J. (2021), *European Journal of Transport and Infrastructure Research* 21(3).](https://journals.open.tudelft.nl/ejtir/article/download/5283/5126)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Constrained Bike Lanes."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/bikeways-on-low-speed-low-volume-streets/constrained-bike-lanes/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [FHWA, *Bikeway Selection Guide*, FHWA-SA-18-077 (2019), Figure 9 (PDF page 25) and door-zone discussion, city-hosted copy.](https://www.littlerock.gov/media/5641/fhwa_bikewayselectionguide_2019.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [CROW, GOW30 guide: provisional layout features (May 2023), pages 12 to 16, from the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01, Section 1520.03(1), "Conventional Bike Lane."](https://wsdot.wa.gov/publications/manuals/fulltext/M22-01/1520.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 9E.01, "Bicycle Lanes," and 9E.09, "Shared-Lane Marking."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9E.05, "Bicycle Lanes at Circular Intersections."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
