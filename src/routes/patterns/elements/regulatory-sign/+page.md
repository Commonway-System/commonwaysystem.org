---
title: "Regulatory Sign"
description: "A sign that gives notice of a traffic law or rule, such as a stop sign, a speed limit or a turn restriction."
patternId: ELM-RGS-11
status: recommended
date: 2026-08-31
image: /patterns/elm-rgs-11-regulatory-sign.png
llms: "A sign that gives notice of a traffic law or rule, such as a stop sign, a speed limit or a turn restriction. Design first, then sign: use one only where needed, after a physical change to the street has been considered."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-rgs-11'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A sign that gives notice of a traffic law or rule, such as a stop sign, a speed limit or a turn restriction.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

The Overview illustration is based on a [photo by Eric Fischer](https://commons.wikimedia.org/wiki/File:Bioswale_%2838067590806%29.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Some rules of the road only exist where a sign says so. The federal manual sorts signs by job: regulatory signs give notice of laws, warning signs of things that might not be obvious, and guide signs help people find their way.<Citation index={1} />

## Key considerations

### Design first, then sign

A sign goes up only where it is needed, and after a physical change to the street has been considered. This follows Dutch national rules, which also leave signs out where the road's layout already produces the behavior.<Citation index={2} />

A sign doesn't wait for a rebuild in these cases:

- The law requires it.
- A danger hasn't been fixed yet.
- A safer speed limit is a first step.
- The sign helps people find their way. There the rule means fewer and clearer signs.

### What signs alone do

In Seattle, new 25 mph signs every quarter mile, with no other changes, cut the speed that 85 of 100 drivers stayed under by about 2 mph (31.2 to 29.0). Injury crashes fell 18% and all crashes 22%.<Citation index={3} /> The study compared before and after on the same streets, with no comparison streets, and as little as a year of later data.

A stop sign is not a way to slow traffic. The federal manual forbids stop and yield signs used for speed control.<Citation index={4} /> See [All-Way Stop](/patterns/intersections/all-way-stop/) <IdPill id="INT-AWS-04" />.

### Speed limits

A speed limit that differs from the one set in law needs an engineering study. Where drivers go much faster than the posted limit and the setting doesn't justify a higher one, the federal manual says to consider changing the street, enforcement or other measures.<Citation index={5} />

### Too many signs

The federal manual warns that regulatory signs used to excess tend to lose their effect. It asks agencies to remove clutter, and to review nearby signs whenever one is added.<Citation index={6} />

### Placement

| Part | Dimension |
| --- | --- |
| Bottom of sign where people walk, bike or park | At least 7 ft<Citation index={7} /> |
| Bottom of sign over a sidewalk | At least 7 ft<Citation index={7} /> |
| Bottom of sign at a rural roadside | At least 5 ft<Citation index={7} /> |
| Side offset from the travel lane | 12 ft as general guidance; at least 1 ft from the curb face where sidewalks are narrow<Citation index={8} /> |

Sign posts should not intrude into the usable width of a sidewalk, and posts in the roadside clear zone must be built to give way when hit.<Citation index={8} />

## Related patterns

<div class="cw-links">

- [Warning Sign](/patterns/elements/warning-sign/) <IdPill id="ELM-WNS-12" />
- [Guide Sign](/patterns/elements/guide-sign/) <IdPill id="ELM-GDS-13" />
- [All-Way Stop](/patterns/intersections/all-way-stop/) <IdPill id="INT-AWS-04" />
- [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> (changing the street instead)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2A.03, "Classification of Signs".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Netherlands, *Uitvoeringsvoorschriften BABW inzake verkeerstekens* (national rules for placing traffic signs, in Dutch), Chapter I paragraph 2 and Chapter II paragraph 1, text in force since October 1, 2023.](https://wetten.overheid.nl/BWBR0009104/)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Seattle Department of Transportation, *Speed Limit Case Studies* (July 2020).](https://www.seattle.gov/documents/Departments/SDOT/VisionZero/SpeedLimit_CaseStudies_Report.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2B.06, "General Considerations".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2B.21, "Speed Limit Sign".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2A.20, "Excessive Use of Signs," and Chapter 2B, "Regulatory Signs, Barricades, and Gates".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2A.15, "Mounting Height".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2A.16, "Lateral Offset".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
