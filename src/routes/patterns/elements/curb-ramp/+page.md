---
title: "Curb Ramp"
description: "A short slope that connects the sidewalk to the street at a crossing, so people using wheelchairs, strollers or walkers don't have to go over a curb."
patternId: ELM-CRP-03
status: recommended
date: 2026-08-31
image: /patterns/elm-crp-03-curb-ramp.png
llms: "A short slope that connects the sidewalk to the street at a crossing, so people using wheelchairs, strollers or walkers don't have to go over a curb. One straight ramp for each crosswalk, no steeper than 1:12 and at least 4 ft wide."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-crp-03'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A short slope that connects the sidewalk to the street at a crossing, so people using wheelchairs, strollers or walkers don't have to go over a curb.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

For someone using a wheelchair, a curb with no ramp ends the trip. Federal rules already require ramps at intersections with curbs whenever a street or sidewalk is built or altered.<Citation index={1} /> What varies is how well they work.

## Key considerations

### One ramp for each crosswalk

Each crosswalk gets its own straight ramp, lined up with it. Most corners need two.

A single diagonal ramp at the corner point often sends wheelchair users into the roadway outside the crosswalk.<Citation index={2} /> It can also aim a blind person at the middle of the intersection.<Citation index={3} /> It is allowed only when altering an existing corner where two ramps truly can't be built. PROWAG has the same rule.<Citation index={4} />

The binding rule for ordinary streets is looser. The 2010 ADA Standards still allow diagonal ramps.<Citation index={5} />

### Which shape

- **Straight out from the sidewalk** is the normal choice. It drains well, and on a tight corner it can line up closely with the crosswalk.<Citation index={6} />
- **Along the curb** fits a narrow sidewalk. The sidewalk itself slopes down to a level landing. Put a drain nearby, because water and debris can collect on that landing.<Citation index={6} />
- **A bit of both** works where a planting strip sits between the sidewalk and the curb.<Citation index={6} />

A [raised crosswalk](/patterns/elements/vertical-speed-control/) can bring the street up to the sidewalk and need no ramp at all.

### Dimensions

The figures come from PROWAG:<Citation index={4} />

| Part | Dimension |
| --- | --- |
| Slope | 1:12 (8.3%) at most |
| Cross slope | 1:48 (2.1%) at most, or the crosswalk's own slope |
| Width, not counting sloped sides | At least 4 ft; the full path width on a shared-use path |
| Sloped sides, where people walk across them | 1:10 at most |
| Level landing at the top, where people turn | At least 4 by 4 ft |
| Clear space at the bottom | At least 4 by 4 ft, inside the crosswalk and out of the way of cars and bikes going past |

- Where a long, steep site would need more than 15 ft of ramp, the slope may be steeper than 1:12.
- The change in slope where the ramp meets the gutter is 13.3% at most. Otherwise, add 2 ft of nearly flat surface.
- There is no lip or step anywhere on the ramp.
- Every ramp at a crosswalk has a [warning strip](/patterns/elements/detectable-warning-surface/) at the bottom.

### Water at the bottom

Water from the street can flood the foot of a ramp. Washington State requires a design that keeps it from pooling, often with a drain beside the ramp, and keeps the drain itself out of the walking route.<Citation index={6} />

### What isn't known

No study was found that measured how ramps change crashes or how often people go out, or that compared one ramp shape with another. The case for them is access.

## Related patterns

<div class="cw-links">

- [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" /> (goes on every ramp at a crosswalk)
- [Crosswalk](/patterns/elements/crosswalk/) <IdPill id="ELM-CRW-08" /> (the ramp sits inside its lines)
- [Curb](/patterns/elements/curb/) <IdPill id="ELM-CRB-01" /> (corner radius and curb shapes)
- [Curb Extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" /> (can make room for two ramps on a corner)
- [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> (raised crossings)
- [Curb Cut / Driveway Apron](/patterns/elements/curb-cut-driveway-apron/) <IdPill id="ELM-CCA-04" /> (a slope for cars, with the sidewalk kept flat)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [28 CFR 35.151(i), "Curb ramps," Americans with Disabilities Act Title II regulations, as published by Cornell's Legal Information Institute.](https://www.law.cornell.edu/cfr/text/28/35.151)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [U.S. Access Board, preamble to PROWAG (2023), on Section R203.6.1.](https://www.access-board.gov/prowag/preamble.html)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Texas DOT, *Roadway Design Manual*, Section 19.4.5, "Curb Ramp Types."](https://www.txdot.gov/manuals/des/rdw/chapter-19-pedestrian-facilities/19-4-curb-ramp-design/19-4-5-curb-ramp-types.html)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R203.6.1.1 (one ramp per crosswalk), Section R205.2 (warning surfaces) and Section R304, "Curb Ramps and Blended Transitions."](https://www.access-board.gov/prowag/complete.html)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Section 406.6, "Diagonal Curb Ramps."](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01 (November 2026), Section 1510.09, "Curb Ramps and Blended Transitions," and Section 1510.12, "Drainage."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
