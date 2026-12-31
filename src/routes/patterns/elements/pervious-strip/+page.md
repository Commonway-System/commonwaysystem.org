---
title: "Pervious Strip"
description: "A long, narrow strip of planting or permeable paving that lets rain soak into the ground beside a street."
patternId: ELM-PVS-21
status: situational
date: 2026-08-31
image: /patterns/elm-pvs-21-pervious-strip.png
llms: "A long, narrow strip of planting or permeable paving that lets rain soak into the ground beside a street. A cheap first step that is unlikely to treat a full design storm."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-pvs-21'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A long, narrow strip of planting or permeable paving that lets rain soak into the ground beside a street.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Where there is no room for a swale, a narrow strip can still take in some rain. NACTO calls it a cheap first step, and says it is unlikely to treat the full storm that water quality rules design for.<Citation index={1} />

## Key considerations

- **Run it long:** continuous runs, with street furniture and utility boxes grouped out of the way.<Citation index={1} />
- **Keep it nearly level across:** side slopes of 2% at most. A planted "green gutter" form is at most 3 ft wide and holds up to 4 in of water.<Citation index={1} />
- **Check the soil:** add an underdrain, a pipe that carries water away, where it drains too slowly, and protect buried utilities.<Citation index={1} />
- **Choose the surface for the load:** a paved strip in a parking lane must carry vehicles, and follows the rules on [Pervious Pavement](/patterns/elements/pervious-pavement/) <IdPill id="ELM-PVP-22" />. A planted strip that takes in street water has the edge rules on [Stormwater Planter](/patterns/elements/flow-through-planter/) <IdPill id="ELM-FTP-20" />.
- **Keep loose gravel off walking routes:** walking surfaces must be firm, stable and slip resistant.<Citation index={2} /> A Dutch guide also says to avoid loose or wide-jointed paving where many people walk or ride bikes.<Citation index={3} />
- **Clean it:** sediment builds up and has to be removed.

No study of how well strips perform on their own was found.

## Related patterns

<div class="cw-links">

- [Pervious Pavement](/patterns/elements/pervious-pavement/) <IdPill id="ELM-PVP-22" /> (the paving, its upkeep and where it may go)
- [Bioswale](/patterns/elements/bioswale/) <IdPill id="ELM-BIO-19" /> (where there is more room)
- [Stormwater Planter](/patterns/elements/flow-through-planter/) <IdPill id="ELM-FTP-20" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pervious Strips."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/stormwater-management/pervious-strips/)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R302.6, "Surfaces."](https://www.access-board.gov/prowag/complete.html)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [STOWA and Stichting RIONED (Netherlands), guidance on infiltration facilities, STOWA 2026-03 (in Dutch).](https://www.stowa.nl/sites/default/files/assets/PUBLICATIES/Publicaties%202026/STOWA-2026-03-Infiltratievoorzieningen.pdf)
