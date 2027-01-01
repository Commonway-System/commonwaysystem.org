---
title: "Pervious Pavement"
description: "Paving that lets rain drain straight through it into a bed of crushed stone below, instead of running off."
patternId: ELM-PVP-22
status: situational
date: 2026-08-31
image: /patterns/elm-pvp-22-pervious-pavement.png
llms: "Paving that lets rain drain straight through it into a bed of crushed stone below, instead of running off. For parking lanes, quiet streets with few trucks and parts of a sidewalk outside the clear walking path."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-pvp-22'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Paving that lets rain drain straight through it into a bed of crushed stone below, instead of running off.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

The Overview illustration is based on a [photo by Aaron Volkening](https://commons.wikimedia.org/wiki/File:MKE-GreenAlley_Southlawn_16.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Ordinary paving sends nearly all its rain to drains. Pervious paving stores water in the stone below and lets it soak into the soil, without taking extra space. The three common kinds are porous asphalt, pervious concrete and concrete pavers with stone-filled joints.<Citation index={1} />

## Key considerations

### Where it goes

- **Parking lanes and parking lots.**
- **Quiet streets with few trucks.**
- **Parts of a sidewalk outside the clear walking path.**

### Where it doesn't

- **The clear walking path, crosswalks, bike lanes and bike paths**, and the roadway of a Bicycle Boulevard. It makes the ride bumpy. This is the Commonway System's own rule: NACTO accepts porous asphalt or concrete for biking,<Citation index={2} /> and the U.S. Environmental Protection Agency (EPA) lists sidewalks and bike lanes as suitable.<Citation index={1} />
- **Gas stations and loading areas**, where spills could soak into the ground.<Citation index={1} />
- **Under trees that drop a lot of debris**, or beside ground that washes mud onto it.<Citation index={1} />
- **Slopes over 5%.**<Citation index={2} />

It is also a poor fit for high-volume, fast or heavy traffic.<Citation index={1} /><Citation index={2} />

### Water and soil

The stone base is sized for the traffic it carries and the water it must hold. Slow soils need an underdrain (a pipe that carries water away), and a liner goes in where water must not soak into the ground.<Citation index={1} /> NACTO also advises checking the soil for contamination and draining within 48 hours.<Citation index={3} /> Keep paving nearby from draining onto it where possible; the EPA caps that at twice its area in most cases.<Citation index={1} />

Nobody should build it without a cleaning plan and somewhere for water to go if it clogs, such as an overflow drain.

### Clogging is the main failure

Grit fills the gaps. The EPA suggests vacuuming twice a year, with a check 4 to 6 months after building and yearly after that.<Citation index={1} /> Vacuuming doesn't always restore it. In a U.S. Geological Survey test in Madison, Wisconsin, paving took in runoff from a parking lot 10 times its size, far more than usual, to speed up clogging. Pervious concrete and pavers were effectively sealed in about a year, and vacuuming helped the pavers but hardly the asphalt or concrete.<Citation index={4} />

### Cold places

It can be used in cold climates, with no sand and no snow piled on it.<Citation index={1} /> It can need less road salt: one porous asphalt lot in New Hampshire needed 75% less.<Citation index={5} /> It does not remove salt or other dissolved pollutants from the water.<Citation index={4} />

## Related patterns

<div class="cw-links">

- [Pervious Strip](/patterns/elements/pervious-strip/) <IdPill id="ELM-PVS-21" /> (the narrow form)
- [Bioswale](/patterns/elements/bioswale/) <IdPill id="ELM-BIO-19" />
- [Surface Parking Lot](/patterns/facilities/surface-parking-lot/) <IdPill id="FAC-SPL-04" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [U.S. EPA, *Green Streets Handbook*, EPA 841-B-18-001 (2021), Section 6.8.](https://www.epa.gov/sites/default/files/2021-04/documents/green_streets_design_manual_feb_2021_web_res_small_508.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Stormwater Guide*, "Permeable Pavement."](https://nacto.org/publication/urban-street-stormwater-guide/green-stormwater-elements/permeable-pavement/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pervious Pavement."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/stormwater-management/pervious-pavement/)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [W. Selbig and N. Buer, *Hydraulic, Water-Quality, and Temperature Performance of Three Types of Permeable Pavement under High Sediment Loading Conditions*, U.S. Geological Survey Scientific Investigations Report 2018-5037.](https://pubs.usgs.gov/sir/2018/5037/sir20185037.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [U.S. EPA, National Menu of Best Management Practices, "Permeable Pavements" fact sheet.](https://www.epa.gov/system/files/documents/2021-11/bmp-permeable-pavements.pdf)
