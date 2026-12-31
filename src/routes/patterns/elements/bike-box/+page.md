---
title: "Bike Box"
description: "A marked space ahead of the stop line at a traffic signal, where people biking wait in front of cars on red so drivers can see them."
patternId: ELM-BKB-42
status: situational
image: /patterns/elm-bkb-42-bike-box.png
date: 2026-08-31
llms: "A marked space ahead of the stop line at a traffic signal, where people biking wait in front of cars on red so drivers can see them. Use it at signals only, at least 10 ft deep, with no turn on red from that lane."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-bkb-42'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A marked space ahead of the stop line at a traffic signal, where people biking wait in front of cars on red so drivers can see them.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A rider waiting beside or behind cars at a red light is easy to miss. The box puts them in front.

It helps only while the light is red. A rider who arrives on green still meets turning cars, so the box does not replace a separate signal phase where that is the problem.<Citation index={1} />

## Key considerations

### Where it fits

- At signals only, with a bike lane leading in.<Citation index={1} /><Citation index={2} />
- Where conflicts between turning cars and bikes going through have been seen. Weigh a head start or a separate signal phase too.<Citation index={1} />
- Not as a way to turn left, except in the rare case where the bike lane runs between a through lane and a left turn lane.<Citation index={2} />

The Commonway System makes every signal it keeps or builds a [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" />, which can take the place of a box.<Citation index={3} />

### Size and rules

| Part | Dimension |
| --- | --- |
| Depth, from the drivers' stop line to the riders' line | 10 ft at least (federal);<Citation index={1} /> 10 to 16 ft in Washington, DC<Citation index={3} /> |
| Width | The full width of the car lane<Citation index={2} /> |
| Gap to the crosswalk | 1 ft at least in Washington State; 4 ft in Washington, DC<Citation index={2} /><Citation index={3} /> |

- No turn on red from the lane with the box.<Citation index={1} />
- At least one bike symbol. Green paving is optional federally; where used, it covers the whole box.<Citation index={4} /><Citation index={1} />
- If the box spans more than one lane, the crosswalk it sits beside needs countdown signals.<Citation index={1} />
- If the stop line moves back to make room, the yellow and all-red times are recalculated.<Citation index={1} />

### Evidence

Results are mixed.

- Portland, ten intersections with boxes: 73% of stopping drivers stayed out of the box entirely, and conflicts fell while bikes and right turns rose.<Citation index={5} />
- A Portland study of 11 boxes found 18 conflicts before and 19 after, too few to test. Reported crashes rose at three intersections and fell at five.<Citation index={6} />
- Charlottesville, Virginia: riders used the two boxes properly only 46% and 24% of the time.<Citation index={7} />

## Related patterns

<div class="cw-links">

- [Green Pavement / Conflict Marking](/patterns/elements/green-pavement-conflict-marking/) <IdPill id="ELM-GPM-38" /> (often fills the box)
- [Two-Stage Turn Queue Box](/patterns/elements/two-stage-turn-queue-box/) <IdPill id="ELM-TSQ-43" /> (for turning left without merging)
- [Bicycle Signal](/patterns/elements/bicycle-signal/) <IdPill id="ELM-BCS-16" /> (handles conflicts on green)
- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9E.12, "Bicycle Box."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01, Section 1520.06(2), "Intersection Bike Boxes."](https://wsdot.wa.gov/publications/manuals/fulltext/M22-01/1520.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [District Department of Transportation (Washington, DC), *Bicycle Facility Design Guide*, Version 2 (2020), bicycle boxes and protected intersections.](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 3H.06, "Green-Colored Pavement for Bicycle Facilities."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Dill, J., Monsere, C. and McNeil, N., *Evaluation of Bike Boxes at Signalized Intersections*, OTREC-RR-11-06 (2011).](https://pdxscholar.library.pdx.edu/usp_fac/18/) Only the abstract was read.
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Farley, W.R. (2014), *An Analysis of Bicycle-Vehicle Interactions at Signalized Intersections with Bicycle Boxes*, Portland State University thesis.](https://pdxscholar.library.pdx.edu/open_access_etds/1618) Only the abstract was read.
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Virginia Transportation Research Council, report 19-R17 (2019), Charlottesville bike boxes and turn boxes.](https://vtrc.virginia.gov/reports/all-reports/19-r17/) Only the report summary was read.
