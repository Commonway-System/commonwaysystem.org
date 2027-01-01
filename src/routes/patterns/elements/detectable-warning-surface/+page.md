---
title: "Detectable Warning Surface"
description: "A strip of small raised domes, in a color that stands out, that tells people who are blind or have low vision that they have reached the edge of the street or a platform."
patternId: ELM-DWS-10
status: recommended
date: 2026-08-31
image: /patterns/elm-dws-10-detectable-warning-surface.png
llms: "A strip of small raised domes, in a color that stands out, that tells people who are blind or have low vision that they have reached the edge of the street or a platform. At least 24 in deep, across the full width of the ramp or opening."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-dws-10'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A strip of small raised domes, in a color that stands out, that tells people who are blind or have low vision that they have reached the edge of the street or a platform.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A curb tells a blind person where the sidewalk ends. A ramp or a raised crossing takes that sign away. The domes put it back, underfoot. The color does the same job for people with low vision.

## Key considerations

### Where it goes

PROWAG asks for one at each of these:<Citation index={1} />

- Curb ramps at crosswalks, and level or raised crossings
- Both edges of an [island](/patterns/elements/pedestrian-safety-island-refuge/) with a path cut through it
- Sidewalks that cross a driveway with a stop sign, yield sign or signal
- Transit platform edges without a screen or guard
- Places where a walkway crosses railroad tracks away from a street

It leaves out ramps that only serve parking or loading spaces.

For ordinary streets, the law is less clear than the practice. The Justice Department's 2010 ADA Standards ask for these surfaces at platform edges but don't list them for curb ramps.<Citation index={2} /> The Transportation Department's 2006 standards, which cover public transportation facilities, do require them on curb ramps.<Citation index={3} />

### Where it doesn't go

The domes mean "stop, traffic ahead." Using them for anything else weakens the message.

- **Not as a guide.** Few blind people can work out which way to walk from the domes.<Citation index={4} />
- **Not between a sidewalk and a bike lane at the same level.** A ribbed strip marks that edge. See [Curb](/patterns/elements/curb/).

### Size and color

| Part | Dimension |
| --- | --- |
| Depth, the way people walk | At least 24 in<Citation index={1} /> |
| Width | The full width of the ramp, landing or opening<Citation index={1} /> |
| Dome height | 0.2 in<Citation index={1} /> |
| Dome spacing, center to center | 1.6 to 2.4 in<Citation index={1} /> |
| Position | At the back of the curb, or within 6 in of the pavement edge where there is no curb. Where a ramp ends further back, at the foot of the ramp<Citation index={1} /> |

**Color.** Strong contrast with the paving around it: yellow on dark paving, dark red on light. No single color is required.<Citation index={5} /> In a test with 50 people with low vision, surfaces close to the sidewalk's own color were seen by few of them.<Citation index={6} />

**When to go deeper.** In a 1994 test with 24 blind people, 24 in was enough for them to stop in time on 90% of approaches. It took 36 in to reach 95%.<Citation index={7} /> California requires 36 in.<Citation index={5} /> But a deeper strip is harder to roll over, which is why the federal guideline asks only for 24.<Citation index={5} />

The Commonway System suggests 36 in where there is no curb and little else marks the edge, such as raised crossings and [continuous sidewalks](/patterns/intersections/continuous-sidewalk/). That is its own advice.

### Keeping it working

- **Smooth paving around it.** Rough or bumpy paving next to the domes makes them harder to notice.<Citation index={7} />
- **Snowplows.** In Montana, plows damaged stainless steel panels, and the state replaced them with cast iron as they broke. Cast iron panels at another site held up well.<Citation index={8} />
- **Fading.** Contrast can change as materials age, so check it over time.<Citation index={6} />

### What isn't known

The tests measured whether people notice the domes. No study was found of whether they reduce crashes or injuries. The 1994 tests used transit platform materials, not street corners.

## Related patterns

<div class="cw-links">

- [Curb Ramp](/patterns/elements/curb-ramp/) <IdPill id="ELM-CRP-03" /> (where most of these go)
- [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> (one at each edge)
- [Continuous Sidewalk / Raised Junction](/patterns/intersections/continuous-sidewalk/) <IdPill id="INT-CSJ-06" /> (no curb to mark the street edge)
- [Curb](/patterns/elements/curb/) <IdPill id="ELM-CRB-01" /> (the edge between a sidewalk and a bike lane)
- [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" /> (the platform edge)
- [Railroad Grade Crossing](/patterns/intersections/railroad-grade-crossing/) <IdPill id="INT-RGC-15" /> (how far the strip sits from the rails)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R205 and R305, "Detectable Warning Surfaces."](https://www.access-board.gov/prowag/complete.html)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Sections 406, 705 and 810.5.2.](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [U.S. Department of Transportation, *ADA Standards for Transportation Facilities* (2006), Section 406.8, as published by the U.S. Access Board.](https://www.access-board.gov/ada/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [FHWA, *Accessible Shared Streets* (2017), Section 5.3, "Detectable Warning Surfaces," citing Scott et al. (2011).](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/accessible_shared_streets/) The original study was not read.
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [U.S. Access Board, preamble to PROWAG (2023), on Sections R305.1.3 (contrast) and R305.1.4 (size).](https://www.access-board.gov/prowag/preamble.html)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Jenness, J. and Singer, J., *Visual Detection of Detectable Warning Materials by Pedestrians with Visual Impairments* (Westat for FHWA, 2006), archived copy.](https://webarchive.library.unt.edu/eot2008/20090812225342id_/http://access-board.gov/research/dw-fhwa/report.htm)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Federal Transit Administration, *Detectable Warnings: Detectability by Individuals with Visual Impairments, and Safety and Negotiability on Slopes for Persons with Physical Impairments* (September 1994), executive summary.](https://libraryarchives.metro.net/DPGTL/usdot/1994-detectable-warnings-detectability-by-individuals-with-visual-impairments-and-safety-and-negotiability-on-slopes-for-persons-with-physical-impairments-final-report.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [Montana DOT, *Experimental Projects Final Report*, project MT-12-06, on truncated domes in asphalt in Missoula and Three Forks (June 2016).](https://mdt.mt.gov/other/webdata/external/research/docs/epsl/dwd/FINAL_JUN16.pdf)
