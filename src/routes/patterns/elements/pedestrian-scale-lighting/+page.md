---
title: "Pedestrian-scale Lighting"
description: "A low lamp, about 12 to 20 ft tall, that lights a sidewalk or path for the people walking on it."
patternId: ELM-PSL-27
status: recommended
date: 2026-08-31
image: /patterns/elm-psl-27-pedestrian-scale-lighting.png
llms: "A low lamp, about 12 to 20 ft tall, that lights a sidewalk or path for the people walking on it. Warm white, 3000 K at most, aimed down and shielded."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-psl-27'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A low lamp, about 12 to 20 ft tall, that lights a sidewalk or path for the people walking on it.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

The Overview illustration is based on a [photo by Infrogmation of New Orleans](https://commons.wikimedia.org/wiki/File:Armstrong_Park_New_Orleans_scan_1991.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Tall street lights are placed for the roadway and can leave a sidewalk dim or harsh. People walking need to see bumps in the pavement and each other's faces.<Citation index={1} /> In a Maryland county survey, about one in five people who had difficulty using sidewalks named poor lighting among their four biggest problems.<Citation index={1} />

No proof was found that these lights alone reduce crashes.

## Key considerations

### Even light first

Even light without glare or dark patches matters more than either the height or the color. Dark patches can look like holes, or hide them, and glare can linger in the eyes.<Citation index={1} />

### Color, height and direction

| Part | Guidance |
| --- | --- |
| Color | Warm white, 3000 K at most, warmer near wildlife<Citation index={2} /> |
| Direction | Aimed down and shielded<Citation index={2} /> |
| Height | About 12 to 20 ft; Utrecht uses 13 to 20 ft in residential areas<Citation index={3} /> |

In lighting trials for a Stanford University campus, people preferred warm light (2700 to 3000 K) and luminaires with less glare.<Citation index={4} /> Effects of LED light on wildlife are not yet well understood.<Citation index={5} /> Lower lamps are easier to damage, so plan for repairs.

LED lamps follow the limits on [Street Light](/patterns/elements/street-light/) <IdPill id="ELM-STL-26" />, including turning lights off near trees late at night where few people walk.

### How much light

Montgomery County, Maryland, asks for about 0.9 footcandles (10 lux) on downtown sidewalks and 0.5 on neighborhood streets.<Citation index={1} /> It is one county's guide. The national recommended practice is sold, and was not read.<Citation index={6} />

### Where

Start where people walk at night: crossings, bus stops, school and shopping streets, and places with a history of crashes.<Citation index={7} /> Poles stay out of the walking path. A crosswalk needs its own lighting, set out on [Street Light](/patterns/elements/street-light/) <IdPill id="ELM-STL-26" />; a low lamp is not a substitute.

## Related patterns

<div class="cw-links">

- [Street Light](/patterns/elements/street-light/) <IdPill id="ELM-STL-26" /> (crosswalk lighting, dimming and LED limits)
- [Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" /> (keeping lights and trees apart)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, chapter on lighting.](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Montgomery Planning (Maryland), Vision Zero toolkit, lighting sheet.](https://montgomeryplanning.org/wp-content/uploads/2021/08/vz-lighting.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Utrecht, *Handboek Openbare Ruimte* (in Dutch), page 50.](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Pacific Northwest National Laboratory, *Pedestrian Friendly Outdoor Lighting*, PNNL-23085 (2013), for the U.S. Department of Energy.](https://www.pnnl.gov/main/publications/external/technical_reports/PNNL-23085.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [T. Longcore, *Effects of LED Lighting on Terrestrial Wildlife*, Caltrans report CA23-3696.](https://dot.ca.gov/-/media/dot-media/programs/research-innovation-system-information/documents/final-reports/ca23-3696-finalreport.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [ANSI/IES RP-8-25, "Lighting Roadway and Parking Facilities."](https://store.ies.org/product/recommended-practice-lighting-roadway-and-parking-facilities/) The standard was not read.
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual*, Chapter 1510, "Pedestrian Facilities."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
