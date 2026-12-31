---
title: "Rumble Strip"
description: "Grooves or raised bars in the pavement that warn a driver with noise and vibration."
patternId: ELM-RMS-07
status: situational
date: 2026-08-31
image: /patterns/elm-rms-07-rumble-strip.png
llms: "Grooves or raised bars in the pavement that warn a driver with noise and vibration. Mainly for rural roads; none along streets of 35 mph or less."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-rms-07'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Grooves or raised bars in the pavement that warn a driver with noise and vibration.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Drivers drift out of their lane when tired or distracted. Strips along the center line or road edge tell them at once. Strips laid across the lane warn of a stop or curve ahead. Both are about attention, not holding down speed; see [Vertical Speed Control](/patterns/elements/vertical-speed-control/) for that.

## Key considerations

### What the evidence shows

On rural two-lane roads in Kentucky, Missouri and Pennsylvania, center line and shoulder strips together cut fatal and injury crashes about 23% and all crashes studied about 20%. Intersection and animal crashes were left out.<Citation index={1} />

Strips across the lane before stop signs, at 154 rural intersections in Iowa and Minnesota, cut fatal and serious injury crashes about 39%. They did not reduce crashes overall.<Citation index={2} />

### Where to leave them out

- No strips along streets of 35 mph or less. This is the Commonway System's own rule; Washington State likewise keeps center line strips off urban roads at 35 or less.<Citation index={3} />
- On faster roads within about 600 ft of homes, schools, churches or campgrounds, the quieter wavy (sinusoidal) type is used, not nothing. The distance is Washington's.<Citation index={3} />

At one North Carolina site, the wavy type was about as loud as the standard one at 50 ft, 3 decibels quieter at 100 ft and 9 quieter at 200 ft.<Citation index={4} /> No crash results for it were found. A Minnesota study, as the state reports it, measured 62 decibels still at 300 ft from a standard strip.<Citation index={5} /> The study itself was not read.

### Room for biking

A strip never counts as separation between bikes and cars, and it is a hazard to ride over.<Citation index={6} /><Citation index={7} /> Shoulder strips go in only where this is left:<Citation index={3} /><Citation index={6} />

| Part | Dimension |
| --- | --- |
| Smooth shoulder left for biking | At least 4 ft |
| Beside a curb or guardrail | At least 5 ft |
| Gaps on bike routes | 12 ft clear after every 40 to 60 ft of strip<Citation index={8} /> |

Nothing was found on how rumble strips affect motorcycles.

## Related patterns

<div class="cw-links">

- [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> (for slowing)
- [Warning Sign](/patterns/elements/warning-sign/) <IdPill id="ELM-WNS-12" /> (often paired)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Lyon, C., Persaud, B., and Eccles, K., "Safety Evaluation of Centerline Plus Shoulder Rumble Strips," FHWA-HRT-15-048 (Federal Highway Administration, 2015).](https://www.fhwa.dot.gov/publications/research/safety/15048/15048.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [FHWA-HRT-12-047, evaluation of transverse rumble strips on approaches to stop-controlled intersections.](https://www.fhwa.dot.gov/publications/research/safety/hsis/12047/12047.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1600, "Roadside Safety," Section 1600.06(1), "Rumble Strips and Rumble Stripes" (November 2026).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1600.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [North Carolina DOT research report HWY-88992, on sinusoidal rumble strip noise.](https://connect.ncdot.gov/projects/research/RNAProjDocs/HWY-88992_Final_Report.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Minnesota DOT, rumble strips page.](https://www.dot.state.mn.us/trafficeng/safety/rumble/index.html)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Wisconsin DOT, *Bicycle Facility Design Handbook*, Section 2.6.9, "Rumble strips."](https://wisconsindot.gov/documents/projects/multimodal/bike/facility.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Federal Highway Administration, "Rumble Strips and Bicycle Accommodation," fact sheet.](https://highways.dot.gov/safety/rwd/keep-vehicles-road/rumble-strips/bicycles) The page could not be opened to recheck it.
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), Figure 3-2.](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
