---
title: "Warning Sign"
description: "A sign that gives notice of a situation that might not be obvious, such as a sharp curve, a crossing or a stop ahead."
patternId: ELM-WNS-12
status: situational
date: 2026-08-31
image: /patterns/elm-wns-12-warning-sign.png
llms: "A sign that gives notice of a situation that might not be obvious, such as a sharp curve, a crossing or a stop ahead. Design first, then sign: use one only where the hazard can't be seen in time and can't yet be fixed."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-wns-12'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A sign that gives notice of a situation that might not be obvious, such as a sharp curve, a crossing or a stop ahead.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Sometimes a road holds something a driver can't see early enough, such as a curve that tightens or a stop just over a hill. A warning sign gives notice of it.<Citation index={1} /> It doesn't set a rule, which is the job of a [regulatory sign](/patterns/elements/regulatory-sign/).

## Key considerations

### Design first, then sign

A sign goes up only where it is needed, and after a physical change to the street has been considered. A danger that hasn't been fixed yet still gets its sign now, as does anything the law requires.

Dutch national rules use a danger sign only where road users can't see the hazard well enough or in time.<Citation index={2} />

### Keep them few

The federal manual asks for a minimum of warning signs, because unnecessary ones breed disrespect for all signs. A sign for a seasonal or temporary condition is removed or covered when the condition is gone. Use rests on an engineering study or engineering judgment.<Citation index={3} />

### How much they help

The measured effect can be small. In Washington State, adding chevrons (arrow boards) on unsigned curves of rural two-lane roads cut the crashes studied by about 6% (a crash factor of 0.94, standard error 0.088), which is too little to be sure of any effect.<Citation index={4} /> The full study was not read, only its database record. No study of the effect of pedestrian or school warning signs was read.

### Placement and size

A sign goes far enough ahead for a driver to react. For a possible stop, the federal manual's guide distances are:<Citation index={5} />

| Posted or typical speed | Distance ahead |
| --- | --- |
| 20 mph | 115 ft |
| 25 mph | 155 ft |
| 30 mph | 200 ft |
| 35 mph | 250 ft |

Curves, lane changes and heavy traffic have their own distances. On multilane roads posted above 35 mph, diamond signs facing traffic are at least 36 by 36 in.<Citation index={6} /> Mounting heights are the same as for [regulatory signs](/patterns/elements/regulatory-sign/).

## Related patterns

<div class="cw-links">

- [Regulatory Sign](/patterns/elements/regulatory-sign/) <IdPill id="ELM-RGS-11" />
- [Guide Sign](/patterns/elements/guide-sign/) <IdPill id="ELM-GDS-13" />
- [Rumble Strip](/patterns/elements/rumble-strip/) <IdPill id="ELM-RMS-07" /> (sometimes paired ahead of a hazard)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2A.03, "Classification of Signs".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Netherlands, *Uitvoeringsvoorschriften BABW inzake verkeerstekens* (national rules for placing traffic signs, in Dutch), Chapter I paragraph 2 and Chapter II paragraph 1, text in force since October 1, 2023.](https://wetten.overheid.nl/BWBR0009104/)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2C.01, "Application of Warning Signs," and Chapter 2C.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, record 2437, "Install chevron signs on horizontal curves" (Srinivasan et al., 2009).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=2437)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2C.04 and Table 2C-3, "Guidelines for Advance Placement of Warning Signs".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2C.03, "Size of Warning Signs and Plaques".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
