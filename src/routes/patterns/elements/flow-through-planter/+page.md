---
title: "Stormwater Planter"
description: "A walled planting box that takes in runoff from the street or sidewalk and filters it through soil, then drains it through a pipe or lets it soak into the ground."
patternId: ELM-FTP-20
status: situational
date: 2026-08-31
image: /patterns/elm-bio-19-bioswale.png
llms: "A walled planting box that takes in runoff from the street or sidewalk and filters it through soil, then drains it through a pipe or lets it soak into the ground. Where the drop beside a sidewalk is more than 6 in, a raised edge at least 4 in high."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-ftp-20'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A walled planting box that takes in runoff from the street or sidewalk and filters it through soil, then drains it through a pipe or lets it soak into the ground.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Some streets have no room for a sloped [Bioswale](/patterns/elements/bioswale/) <IdPill id="ELM-BIO-19" />. A planter has upright walls and a flat bottom, so it fits beside buildings, driveways, utilities and trees in a narrow sidewalk.<Citation index={1} /> It costs more than a swale for the same job, and the EPA treats it as the choice where space is tight.<Citation index={1} />

## Key considerations

### Two kinds

- **Lined (flow-through) planter:** a closed bottom and an underdrain, a pipe that carries filtered water away. It suits poorly draining or contaminated soil, high groundwater, and sites next to buildings.<Citation index={1} /><Citation index={2} />
- **Open-bottom (infiltration) planter:** water soaks into the ground below. It needs well-draining soil and removes more runoff than a lined one.<Citation index={1} />

### Size

| Part | Dimension |
| --- | --- |
| Flat bottom | At least 2 ft in Portland;<Citation index={3} /> typically 4 ft or more for NACTO<Citation index={4} /> |
| Standing water | 6 to 9 in typical<Citation index={4} /> |
| Time to drain | 24 to 72 hours<Citation index={4} /> |
| Soil, open-bottom planter | At least 2 ft above rock or high groundwater<Citation index={1} /> |

The guidance does not agree. NACTO's street design guide gives 6 in and 24 hours for a lined planter,<Citation index={2} /> and the EPA says runoff should drain in 3 to 4 hours.<Citation index={1} />

### Edges where planting sits below the sidewalk

These edge rules cover any sunken planting beside a sidewalk, swales included.

| Drop from the sidewalk | What goes at the edge |
| --- | --- |
| 6 in or less | A gentle slope or an edge that can be seen |
| More than 6 in | A raised edge at least 4 in high |
| More than 12 in | A raised edge plus a low fence, wall or bench |

The table is the Commonway System's reading of EPA and NACTO advice. The EPA suggests a barrier from a 6 in drop, and says depths in walking areas should not exceed 6 to 12 in.<Citation index={1} /> NACTO calls for an edge that can be felt with a cane, such as a 4 in curb or a fence under 24 in.<Citation index={4} /> A search of the federal accessibility rules found nothing on this edge, and no data on falls was found.

Notches that let sidewalk water in stay narrow. Seats, a wall or a fence also help where a deep planter feels unsafe.<Citation index={1} />

### Beside parked cars

- A flat strip along the curb to step out onto, 3 ft wide, the least the EPA suggests.<Citation index={1} /> Only on an existing street where 3 ft won't fit may it be narrower, down to 1 ft as in Portland's detail,<Citation index={3} /> with a written reason. The exception is the Commonway System's own rule.
- Paths across the planting to the sidewalk.<Citation index={1} />
- Accessible parking spaces keep their full clear area. NACTO also keeps loading areas clear.<Citation index={4} />

### Care

Plan who clears trash and sediment, replaces plants and checks the underdrain, and check the walls and structure yearly.<Citation index={1} /> Lined planters filter and slow water but send none of it into the ground. No pollutant figures for planters alone were found.

## Related patterns

<div class="cw-links">

- [Bioswale](/patterns/elements/bioswale/) <IdPill id="ELM-BIO-19" /> (the sloped channel, where there is room)
- [Tree Pit / Tree Trench](/patterns/elements/tree-pit-tree-trench/) <IdPill id="ELM-TPT-29" /> (soil space for trees)
- [Pervious Strip](/patterns/elements/pervious-strip/) <IdPill id="ELM-PVS-21" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [U.S. EPA, *Green Streets Handbook*, EPA 841-B-18-001 (2021), Sections 4.8, 4.9 and 6.4 and Table 6-3.](https://www.epa.gov/sites/default/files/2021-04/documents/green_streets_design_manual_feb_2021_web_res_small_508.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Flow-Through Planters."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/stormwater-management/flow-through-planters/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Portland, *Stormwater Management Manual* (2025), detail SW-303, "Planter, Parking, 1 ft Step-Out."](https://www.portland.gov/bes/stormwater/documents/sw-303-planter-parking-1ft-step-out/download)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Stormwater Guide*, "Bioretention Planter."](https://nacto.org/publication/urban-street-stormwater-guide/green-stormwater-elements/bioretention-planter/)
