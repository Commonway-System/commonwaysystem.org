---
title: "Bioswale"
description: "A shallow, planted channel with a gentle downhill slope that carries runoff from a street and filters it through plants and soil on the way."
patternId: ELM-BIO-19
status: recommended
date: 2026-08-31
image: /patterns/elm-bio-19-bioswale-2.png
llms: "A shallow, planted channel with a gentle downhill slope that carries runoff from a street and filters it through plants and soil on the way. Water stands about 6 in deep at most, and the channel drains roughly five times its own area."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-bio-19'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A shallow, planted channel with a gentle downhill slope that carries runoff from a street and filters it through plants and soil on the way.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

The Overview illustration is based on a [photo by Aaron Volkening](https://commons.wikimedia.org/wiki/File:GrangeBioret_sept2009_ConcFlume3.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A curb and pipe drain sends rain, and whatever it washes off the street, straight to a storm sewer or waterway. A bioswale slows the water, lets some soak in and filters it. The U.S. Environmental Protection Agency (EPA) says a bioswale can reduce yearly runoff volume by 40%.<Citation index={1} />

A bioswale moves water. A flat planted bed that only holds it is a rain garden, and a walled box is a [Stormwater Planter](/patterns/elements/flow-through-planter/) <IdPill id="ELM-FTP-20" />.

## Key considerations

### Where it fits

It needs more width than a planter, so it suits wider planted strips and medians.

- **Soil:** water has to soak away. NACTO allows infiltration only in well-draining (class A or B) soils.<Citation index={2} /> In slower soils the EPA calls for improved soil or an underdrain, a pipe that carries water out from below.<Citation index={1} />
- **Groundwater:** NACTO asks 5 ft from the bottom of the swale to high groundwater.<Citation index={2} />
- **Slope:** 1 to 2% along the channel is best. Above 5%, use small dams or terraces.<Citation index={1} />
- **Utilities:** a liner or a deep curb protects buried lines.<Citation index={2} />

### Size

| Part | Dimension |
| --- | --- |
| Paved area drained | About 5 times the swale's area<Citation index={1} /> |
| Bottom width | 2 to 8 ft<Citation index={1} /> |
| Side slopes | 4:1 preferred (4 across for 1 down), 3:1 at the steepest<Citation index={2} /> |
| Standing water | 6 in deep at most;<Citation index={1} /> NACTO allows 6 to 12 in<Citation index={2} /> |
| Curb cuts that let water in | At least 18 in wide, 3 to 15 ft apart<Citation index={2} /> |

A Dutch guide prefers water that drains within 48 hours and stands no more than 12 in (30 cm) deep where people live, and slopes of 3:1 or flatter beside walking and bike paths.<Citation index={3} />

### Edges and parked cars

A drop beside a sidewalk needs an edge people can find, and people getting out of parked cars need somewhere to step. The rules are on [Stormwater Planter](/patterns/elements/flow-through-planter/) <IdPill id="ELM-FTP-20" /> and apply here too.

### What it removes, and what it doesn't

Swales are good at catching solids. Studies have also found more bacteria in the water leaving them, perhaps from wildlife and pets.<Citation index={1} /> No single removal figure should be promised.

In Seattle, a 2001 street rebuild replaced ditches with planted swales and ponds and narrowed the pavement. Monitoring to 2002 found no runoff in the dry season and 98% of wet-season runoff held, on a very gently sloped catchment of 2.3 acres. The University of Washington study also found it much less cost-effective, per area served, than a stepped channel nearby.<Citation index={4} />

### Keeping it working

- Stone or a splash pad at each inlet stops erosion, and a small settling area helps where there is much grit.<Citation index={1} />
- Inspect at least yearly and clear trash and sediment.<Citation index={1} />
- Use plants that stand both flooding and dry spells, and salt-tolerant ones where road salt washes in.<Citation index={1} />
- Keep swales that soak water in out of places where snow is piled.<Citation index={1} />

A study of 50 planted rain-treatment beds in western Washington, each at least 10 years old, found they still soaked in water well, with sediment mostly near the inlets.<Citation index={5} />

## Related patterns

<div class="cw-links">

- [Stormwater Planter](/patterns/elements/flow-through-planter/) <IdPill id="ELM-FTP-20" /> (walled, for tight spaces)
- [Pervious Strip](/patterns/elements/pervious-strip/) <IdPill id="ELM-PVS-21" />
- [Pervious Pavement](/patterns/elements/pervious-pavement/) <IdPill id="ELM-PVP-22" />
- [Landscaped Buffer Strip](/patterns/elements/landscaped-buffer-strip/) <IdPill id="ELM-LBS-30" />
- [Curb Cut / Driveway Apron](/patterns/elements/curb-cut-driveway-apron/) <IdPill id="ELM-CCA-04" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [U.S. EPA, *Green Streets Handbook*, EPA 841-B-18-001 (2021), Chapter 6.](https://www.epa.gov/sites/default/files/2021-04/documents/green_streets_design_manual_feb_2021_web_res_small_508.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Bioswales."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/stormwater-management/bioswales/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [STOWA and Stichting RIONED (Netherlands), guidance on infiltration facilities, STOWA 2026-03 (in Dutch).](https://www.stowa.nl/sites/default/files/assets/PUBLICATIES/Publicaties%202026/STOWA-2026-03-Infiltratievoorzieningen.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [R. Horner et al., University of Washington, Water Resources Series report 170 (2002).](https://www.ce.washington.edu/sites/cee/files/pdfs/research/hydrology/water-resources/WRS170.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Washington State Department of Ecology, *Bioretention Hydrologic Performance Study, Phase 3*, fact sheet 25-10-030 (April 2025).](https://apps.ecology.wa.gov/publications/documents/2510030.pdf) The full report was not read.
