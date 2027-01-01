---
title: "Guide Sign"
description: "A sign that helps people find their way, on foot, by bike or driving, with street names, destinations, directions, distances and route numbers."
patternId: ELM-GDS-13
status: recommended
date: 2026-08-31
image: /patterns/elm-gds-13-guide-sign.png
llms: "A sign that helps people find their way, on foot, by bike or driving, with street names, destinations, directions, distances and route numbers. Design first, then sign; for finding the way, that means fewer and clearer signs."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-gds-13'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A sign that helps people find their way, on foot, by bike or driving, with street names, destinations, directions, distances and route numbers.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

The Overview illustration is based on a [photo by Mattes](https://commons.wikimedia.org/wiki/File:GER_%E2%80%94_BY_%E2%80%94_OBB_%E2%80%94_Lkr._BGL_%E2%80%94_Bad_Reichenhall_%E2%80%94_Kurstrasse_%28Wegweiserschilder%29_%E2%80%94_Mattes_2022-04-16.jpg), used under [CC BY 2.0 DE](https://creativecommons.org/licenses/by/2.0/de/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

People need to know where they are and how to get where they are going. Guide signs do that job; [regulatory](/patterns/elements/regulatory-sign/) and [warning](/patterns/elements/warning-sign/) signs do others.<Citation index={1} />

## Key considerations

### Design first, then sign

A sign goes up only where it is needed, after a physical change to the street has been considered. Dutch national rules say the same of all signs.<Citation index={2} /> Finding the way can't wait on a rebuild, so here the rule means fewer and clearer signs.

### Short and readable

- No more than three lines of destinations.<Citation index={3} />
- At least 1 in of letter height for every 30 ft of reading distance.<Citation index={4} />
- Capital letters at least 6 in high on post-mounted guide signs, or 4 in on city streets at 25 mph or less and low-volume roads at 25 mph or less.<Citation index={5} />
- The same names and symbols from one sign to the next, and enough notice before a turn to get into position.

### Biking

The federal manual has bicycle destination and distance signs. Because they are small, they can't replace a car sign when the message is meant for drivers too.<Citation index={6} /> Vancouver's regional guide, from Canada, puts up to three destinations on a decision sign ahead of a turn, confirms the route 20 to 30 m (66 to 98 ft) after it, and repeats a reassurance sign about every 400 m (1,300 ft) in towns and 800 m (2,600 ft) in the country.<Citation index={7} />

On a shared-use path, no part of a sign should be closer than 2 ft to the side of the path or lower than 8 ft over it.<Citation index={8} />

### Walking

Downtown "wayfinding" signs point to civic, cultural and visitor places. The federal manual, which covers the ones drivers read, asks towns to plan them as one local system. They rank below regulatory, warning and main guide signs, must not block them, and never hang overhead.<Citation index={9} /> No study measuring what walking or biking wayfinding does was read.

## Related patterns

<div class="cw-links">

- [Regulatory Sign](/patterns/elements/regulatory-sign/) <IdPill id="ELM-RGS-11" />
- [Warning Sign](/patterns/elements/warning-sign/) <IdPill id="ELM-WNS-12" />
- [Bike Highway](/patterns/collectors/bike-highway/) <IdPill id="COL-BHG-04" />
- [Bicycle Boulevard](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2A.03, "Classification of Signs".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Netherlands, *Uitvoeringsvoorschriften BABW inzake verkeerstekens* (national rules for placing traffic signs, in Dutch), Chapter I paragraph 2 and Chapter II paragraph 1, text in force since October 1, 2023.](https://wetten.overheid.nl/BWBR0009104/)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2D.06, "Amount of Legend," and Chapter 2D, "Guide Signs, Conventional Roads".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2A.08, "Word Messages".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2D.05, "Size of Lettering".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9D.01, "Bicycle Destination and Distance Signs".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [TransLink, *Wayfinding Guidelines for Utility Cycling in Metro Vancouver*, version 1.1 (September 2013), Sections 2.2 and 2.3.](https://www.translink.ca/-/media/translink/documents/cycling/regional-cycling-strategy/wayfinding_guidelines_for_utility_cycling_in_metro_vancouver.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9A.02, "Standardization of Application for Signing".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2D.55, "Community Wayfinding Signs".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
