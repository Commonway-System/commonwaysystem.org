---
title: "Plaza / Parklet"
description: "A public gathering space reclaimed from roadway or parking space, ranging from a single parking-space-sized parklet to a full intersection-corner plaza."
patternId: FAC-PLZ-07
ratings:
  - status: recommended
    where: for plazas
  - status: situational
    where: for parklets
date: 2026-08-31
llms: "A public gathering space reclaimed from roadway or parking space, ranging from a single parking-space-sized parklet to a full intersection-corner plaza."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A public gathering space reclaimed from roadway or parking space, ranging from a single parking-space-sized parklet to a full intersection-corner plaza.

<PatternViewer image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Streets historically allocate nearly all their space to vehicle movement and storage; this pattern documents the deliberate conversion of some of that space into space for people to sit, gather, and linger, a use case with its own siting, furnishing, and drainage considerations distinct from a sidewalk widening alone.

## Key considerations

- Site selection should account for sun exposure, adjacent building frontage activity, and pedestrian flow; a plaza with no reason to stop rarely gets used<Citation index={2} />
- Drainage must be resolved deliberately, since converted roadway space was not designed to shed water toward a pedestrian-occupied surface<Citation index={1} />
- Where a parklet occupies a former parking space, physical protection from adjacent traffic (bollards, curb, planters) is necessary, not optional

## Related patterns

<div class="cw-links">

- [Curb Extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" /> (related Element pattern, since a plaza often anchors at a curb extension or corner)
- [Bench](/patterns/elements/bench/) <IdPill id="ELM-BCH-31" />
- [Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" /> (common furnishing elements)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Freeway cap](/retrofits/network/freeway-cap/) <IdPill id="RFT-NET-04" /> (a park built on a deck over a freeway)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [WSDOT Design Manual, Chapter 1238, "Parklets and Plazas." Drainage, catch-basin avoidance, and railing/planter separation from traffic.](https://wsdot.wa.gov/publications/manuals/fulltext/m22-01/1238.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO Urban Street Design Guide, "Parklets, Pop-ups and Street Seats." Siting principles (sun exposure, adjacent frontage activity).](https://nacto.org/publication/urban-street-design-guide/interim-design-strategies/parklets/)
