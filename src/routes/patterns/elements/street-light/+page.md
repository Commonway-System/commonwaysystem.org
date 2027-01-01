---
title: "Street Light"
description: "A lamp on a tall pole that lights the roadway, intersections and crosswalks so people can see and be seen at night."
patternId: ELM-STL-26
status: recommended
date: 2026-08-31
image: /patterns/elm-stl-26-street-light.png
llms: "A lamp on a tall pole that lights the roadway, intersections and crosswalks so people can see and be seen at night. Light crosswalks from before them, about 20 lux on the person; keep LED lamps at 3000 K at most."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-stl-26'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A lamp on a tall pole that lights the roadway, intersections and crosswalks so people can see and be seen at night.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Lit roads have fewer night crashes. A review of 16 before-and-after studies found that street lighting may prevent crashes, injuries and deaths, though most of the studies were poorly designed.<Citation index={1} />

## Key considerations

### Where light matters most

Light intersections and crosswalks first. NACTO recommends lighting intersections and traffic islands with lower, pedestrian-scale lamps.<Citation index={2} /> Light levels and pole spacing depend on the type of road; the national recommended practice is sold, and was not read.<Citation index={3} /> Even light without dark patches is easier on the eyes than bright spots.<Citation index={4} />

Poles stay out of the clear walking path, and on faster roads they sit back from traffic or break away when hit.

### Lighting a crosswalk

A lamp directly over a crosswalk lights the pavement more than the person. Instead:<Citation index={5} />

- Put a light before the crosswalk on each side that drivers come from, at least 10 ft ahead of it.
- Aim for about 20 lux (about 2 footcandles) on the person, measured upright 5 ft above the road.

These figures come from FHWA's 2008 tests of crosswalks between intersections. Its 2024 update keeps the 10 ft and passes on the lighting industry's targets, which rise with the number of people crossing: 20 lux for up to 10 an hour, 30 for 11 to 99, and 40 for 100 or more. It also reports a later study that found no clear gain in visibility above 10 lux. At intersections it gives 20 to 40 lux as levels that could help.<Citation index={6} />

### Dimming late at night

Street lights may dim late at night. Crossings stay at full level, a judgment of the Commonway System, and main walking routes and bus stops stay well lit. In England and Wales, 62 local councils with usable data, out of 174 asked, saw no change in night crashes after dimming, part-night lighting or switching lights off.<Citation index={7} /> The switch-off figure rests on few councils.

### LED lamps: only with limits

LED lamps are allowed only with these limits, which are the Commonway System's own:

1. Shielded, and mounted to keep light off trees and out of windows. This comes first.
2. Off, not just dimmed, late at night near trees where few people walk. Crossings and main walking routes stay lit.
3. Warm light: 3000 K at most (K, or kelvin, measures how blue the light looks), and about 2200 K beside homes and trees.
4. No brighter than needed.
5. No lights aimed up into trees.
6. Tougher tree species where a light has to be close.

### Trees and sleep

Any light at night can disturb trees. In the United Kingdom, trees in brighter places leafed out up to 7.5 days earlier.<Citation index={8} /> LEDs have been shown to affect them too: studies in Italy<Citation index={9} /> and Hungary<Citation index={10} /> found changes in city tree species under LED street lamps, with some species affected more than others. Purdue University advises keeping the older high-pressure sodium lamps away from trees.<Citation index={11} /> No study was found comparing sodium and LED lamps on street trees.

For sleep, an outdoor test with 29 healthy young adults found no clear change in melatonin, a sleep hormone, under either LED or sodium roadway lights.<Citation index={12} />

## Related patterns

<div class="cw-links">

- [Pedestrian-scale Lighting](/patterns/elements/pedestrian-scale-lighting/) <IdPill id="ELM-PSL-27" /> (the lower lights for sidewalks and paths)
- [Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" /> (spacing between trees and lights)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [F. Beyer and K. Ker, "Street lighting for preventing road traffic injuries," *Cochrane Database of Systematic Reviews* (2009), CD004728.](https://doi.org/10.1002/14651858.CD004728.pub2) Only the abstract was read.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Visibility / Sight Distance."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/visibility-sight-distance/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [ANSI/IES RP-8-25, "Lighting Roadway and Parking Facilities."](https://store.ies.org/product/recommended-practice-lighting-roadway-and-parking-facilities/) The standard was not read.
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, chapter on lighting.](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [FHWA, *Informational Report on Lighting Design for Midblock Crosswalks*, FHWA-HRT-08-053 (2008).](https://www.fhwa.dot.gov/publications/research/safety/08053/08053.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [FHWA, *Informational Report on Lighting Design for Crosswalks*, FHWA-SA-24-025 (December 2024), PDF pages 32, 33 and 56.](https://highways.dot.gov/media/58916) The industry standard it quotes and the later study were not read.
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [R. Steinbach et al., "The effect of reduced street lighting on road casualties and crime in England and Wales," *Journal of Epidemiology and Community Health* 69(11) (2015).](https://pmc.ncbi.nlm.nih.gov/articles/PMC4680141/)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [R. ffrench-Constant et al., "Light pollution is associated with earlier tree budburst across the United Kingdom," *Proceedings of the Royal Society B* (2016).](https://pmc.ncbi.nlm.nih.gov/articles/PMC4936040/)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [E. Lo Piccolo et al., "Shedding light on the effects of LED streetlamps on trees in urban areas: Friends or foes?" *Science of the Total Environment* (2023).](https://doi.org/10.1016/j.scitotenv.2022.161200) Only the abstract was read.
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [F. Kolman et al., "The Effect of 3000 K LED Lamps on the Photosynthesis and Morphology of Deciduous Tree Species," *Plant-Environment Interactions* (2025).](https://pmc.ncbi.nlm.nih.gov/articles/PMC11835768/)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [W. Chaney, "Does Night Lighting Harm Trees?" Purdue Extension FNR-FAQ-17 (2002).](https://www.extension.purdue.edu/extmedia/fnr/fnr-faq-17.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [R. Gibbons et al., "Impact of Solid State Roadway Lighting on Melatonin in Humans," *Clocks & Sleep* 4(4) (2022).](https://pmc.ncbi.nlm.nih.gov/articles/PMC9680288/)
