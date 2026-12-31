---
title: "Organic / Irregular"
description: "An unplanned street layout that grew bit by bit around hills, property lines and old paths, usually found in the oldest part of a town."
patternId: NET-ORG-04
status: descriptive
date: 2026-08-31
image: /patterns/net-org-04-organic-irregular.png
llms: "An unplanned street layout that grew bit by bit around hills, property lines and old paths, usually found in the oldest part of a town. It names what exists and is not recommended for new streets. Changes go block by block, because fire trucks need 20 ft clear and walking routes can be no steeper than 5% unless the street is."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/net-org-04'
</script>

An unplanned street layout that grew bit by bit around hills, property lines and old paths, usually found in the oldest part of a town.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="network" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Many old town centers have streets nobody laid out on a plan.<Citation index={1} /> This page describes that condition. It doesn't recommend building it new, and it doesn't treat an existing one as a problem to erase.

## Key considerations

### Why changes go block by block

Widths, slopes and corners change every few steps, so one standard street won't fit. Two limits decide what each block can do:

- **Fire trucks:** 20 ft clear is normal, as in the model fire code.<Citation index={2} /> [Yield Street](/patterns/local-streets/yield-street/) <IdPill id="LOC-YLD-07" /> and [Living Street](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" /> may use less, with the fire department's written agreement.
- **Walking routes:** no steeper than 5%, unless the street itself is steeper.<Citation index={3} /> That figure comes from the federal accessibility guideline, which is law today for transit stops and federal property, not yet for ordinary streets.

Where a street can't fit both cars and a separate sidewalk, it may work better as a [Living Street](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" />, or closed to cars as a [Pedestrian Street](/patterns/local-streets/pedestrian-plaza/) <IdPill id="LOC-PED-09" />.

### Speed

Bends, narrow streets and short views may slow drivers, but no study measuring that was found.

### Finding the way

A study of 100 cities found street directions in Rome almost evenly spread around the compass. The same was true of Charlotte, North Carolina.<Citation index={4} /> That measure can't tell an old irregular center from newer winding streets. Winding suburban streets with dead ends were planned that way, and belong to [Dendritic / Hierarchical](/patterns/network/dendritic-hierarchical/) <IdPill id="NET-DEN-02" />.

### What the evidence shows

No crash, health or cost study of old irregular street layouts by themselves was found.

## Related patterns

<div class="cw-links">

- [Grid](/patterns/network/grid/) <IdPill id="NET-GRD-01" /> (planned, regular streets)
- [Radial](/patterns/network/radial/) <IdPill id="NET-RAD-03" /> (routes from a center)
- [Dendritic / Hierarchical](/patterns/network/dendritic-hierarchical/) <IdPill id="NET-DEN-02" /> (planned branches and dead ends)
- [Living Street](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" /> (a common fit for narrow old streets)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Marshall, Stephen, *Streets and Patterns* (Spon Press, 2005), Chapter 4, pp. 83-96.](https://www.routledge.com/Streets-and-Patterns/Marshall/p/book/9780415317504) Marshall calls this the A-type, or Altstadt (old town). The book was not reread for this page.
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Seattle Fire Code 2021, Appendix D, Sections D103.1 and D103.3 and Table D103.3, the city's version of the model International Fire Code.](https://www.seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R302.4.1.](https://www.access-board.gov/prowag/complete.html)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Boeing, "Urban spatial order: street network orientation, configuration, and entropy," preprint, PDF p. 7.](https://arxiv.org/pdf/1808.00600)
