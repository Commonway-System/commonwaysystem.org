---
title: "Drinking Fountain"
description: "A public water fountain on a street or in a space beside it, offering free drinking water."
patternId: ELM-DRF-33
status: situational
date: 2026-08-31
image: /patterns/elm-drf-33-drinking-fountain.png
llms: "A public water fountain on a street or in a space beside it, offering free drinking water. Low spout 36 in high at most, with a bottle filler, lead-free parts and water tests."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-drf-33'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A public water fountain on a street or in a space beside it, offering free drinking water.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

People who walk or ride a long way, or who have no easy way to buy water, need somewhere to drink. That matters most on hot days, on trails and where people wait.

Proof of a health benefit is narrow. In a trial at 28 Philadelphia recreation centers, new fountains with bottle fillers, along with water tests, free bottles and promotion, raised water use by about 8.6 more gallons a day than at comparison centers.<Citation index={1} /> These were summer camps, not streets. No study linking fountains to less heat illness was found.

## Key considerations

### Where

A fountain suits some places and not others, so it isn't placed at even intervals. In hot climates, the Commonway System expects one at trailheads, plazas and transit hubs. That is its own judgment.

### Size and access

| Part | Dimension |
| --- | --- |
| Low spout | 36 in high at most<Citation index={2} /> |
| Spout for people standing | 38 to 43 in<Citation index={2} /> |
| Water stream | At least 4 in high, so a cup fits under it<Citation index={2} /> |
| Space in front | 30 by 48 in, approached head-on, with knee and toe room<Citation index={2} /> |

PROWAG asks fountains in the public right-of-way to meet the low-spout, approach and stream rules.<Citation index={3} /> The standing-height spout comes from the federal rules for buildings and sites. The Commonway System also asks for a bottle filler. The fountain stays clear of the walking path.

### Lead

Fountains need lead-free parts and water tests. In 2020, 12 of 56 park fountains in Bryan and College Station, Texas, had lead at 2 micrograms per liter or more. None exceeded the 15 at which the Environmental Protection Agency requires action, though that agency's health goal for lead is zero. Fountains in lower-income neighborhoods were about twice as likely to show it. Each fountain was sampled once, so the cause is unknown.<Citation index={4} />

### Winter

Where it freezes, a self-draining fountain has its valve below the frost line and can run all year.<Citation index={5} /> Otherwise it is drained and shut off for winter.

## Related patterns

<div class="cw-links">

- [Plaza / Parklet](/patterns/facilities/plaza-parklet/) <IdPill id="FAC-PLZ-07" />
- [Multi-Use Trail / Greenway](/patterns/collectors/multi-use-trail-greenway/) <IdPill id="COL-MUT-06" /> (where trailheads are)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" />
- [Bench](/patterns/elements/bench/) <IdPill id="ELM-BCH-31" /> (a common companion)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Lawman et al., "Hydrate Philly: An Intervention to Increase Water Access and Appeal in Recreation Centers," *Preventing Chronic Disease* 17 (2020).](https://pmc.ncbi.nlm.nih.gov/articles/PMC7085906/)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Sections 305 and 602.](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R209.2, "Drinking Fountains".](https://www.access-board.gov/prowag/complete.html)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Fawkes and Sansom, "Preliminary Study of Lead-Contaminated Drinking Water in Public Parks," *International Journal of Environmental Research and Public Health* 18(12) (2021).](https://pmc.ncbi.nlm.nih.gov/articles/PMC8296270/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [New York State Office of General Services, master specification 331205, "Drinking Fountain."](https://online2.ogs.ny.gov/dnc/masterspec24/docs/Division33%20Utilities/331205.0DrinkingFountain.docx)
