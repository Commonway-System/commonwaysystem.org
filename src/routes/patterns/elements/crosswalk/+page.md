---
title: "Crosswalk"
description: "White markings that show where people cross the street and tell drivers to expect them, at a corner or between intersections."
patternId: ELM-CRW-08
status: recommended
date: 2026-08-31
image: /patterns/elm-crw-08-crosswalk.png
llms: "White markings that show where people cross the street and tell drivers to expect them, at a corner or between intersections. High-visibility bars everywhere, at least 10 ft wide, and never paint alone on a wide or fast street."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-crw-08'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

White markings that show where people cross the street and tell drivers to expect them, at a corner or between intersections.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Markings guide people to the best place to cross and warn drivers that a crossing is there. Between intersections, they are also what makes the crossing a legal one.<Citation index={1} /> They don't stop a car. On a wide or fast street, a crosswalk needs more than paint.

## Key considerations

### Raised by default

The Commonway System's normal crosswalk is raised to the height of the sidewalk, so people walk straight across and cars go up and over. It goes on streets of 30 mph or less with two or three lanes and under 9,000 vehicles a day, and on every leg of a roundabout. On other streets the crosswalk is flat, with whatever else that street needs. Raising a crosswalk doesn't by itself make drivers yield. [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> has the sizes and the evidence.

### Bars, not two lines

The Commonway System uses high-visibility markings everywhere: wide bars that run in the direction of traffic, often called ladder or continental. Existing crosswalks with two plain lines at signals and stop signs can stay until the next repainting.

- **Between intersections:** the federal manual says high-visibility markings and warning signs should be used at every crosswalk, and that two-line markings should be kept to signals, stop signs and yield signs.<Citation index={1} />
- **At signals and stop signs:** the reason is people with low vision, who can find and recognize bars more easily.<Citation index={1} /> It isn't a proven gain for drivers. In a Texas study of 78 drivers, bars were seen from farther away between intersections, but at existing intersections there was no clear daytime difference.<Citation index={2} />

In New York City, crashes involving people walking were about half as many after two-line markings were changed to high-visibility ones.<Citation index={3} />

### Size

| Part | Dimension |
| --- | --- |
| Width of the crosswalk | At least 10 ft, or the sidewalk's width if that is wider. This is the Commonway System's number |
| Federal minimum width | 6 ft; 8 ft between intersections at 40 mph or more<Citation index={1} /> |
| Bar width | 12 to 24 in<Citation index={1} /> |
| Gap between bars | 12 to 60 in, and no more than 2.5 times the bar width<Citation index={1} /> |

- Place the bars out of the tire tracks where possible, so they wear more slowly.
- Each [curb ramp](/patterns/elements/curb-ramp/) has to sit inside the lines of the crosswalk it serves.<Citation index={1} />
- Light the crossing so drivers can see the person, not only the paint. See [Street Light](/patterns/elements/street-light/).
- Keep parked cars and tall plants back from both ends. See [Curb Extension](/patterns/elements/curb-extension/).

### Never paint alone on a wide or busy road

A federal study compared 1,000 marked crosswalks with 1,000 matched unmarked ones in 30 American cities. None had a signal or stop sign. It is often used to argue against marking crosswalks at all, but its finding is narrower:<Citation index={4} />

- On two-lane roads, paint alone made no difference.
- With more lanes, paint alone went with more crashes only above about 12,000 vehicles a day, or 15,000 where there was a raised median.

[Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> shows what to add for each speed, number of lanes and level of traffic.

### Never take a crossing away

A crosswalk people use is never removed without giving them a safe way across. Improve it where it is, or open the new one first, close enough to meet the spacing limits on the Midblock Crossing page. Where the money isn't ready, temporary islands and fewer lanes come before erasing it.

This rule is the Commonway System's own.

## Related patterns

<div class="cw-links">

- [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> (what a crossing needs beyond paint, and how far apart)
- [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> (a place to wait halfway)
- [RRFB](/patterns/elements/rrfb/) <IdPill id="ELM-RRF-17" /> (a flashing warning)
- [Pedestrian Hybrid Beacon](/patterns/elements/pedestrian-hybrid-beacon/) <IdPill id="ELM-PHB-18" /> (a red light when someone crosses)
- [Curb Ramp](/patterns/elements/curb-ramp/) <IdPill id="ELM-CRP-03" /> (one for each crosswalk)
- [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" /> (marks the street edge underfoot)
- [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> (the raised crosswalk)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Chapter 3C, "Crosswalk Markings," Sections 3C.01 to 3C.07.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [FHWA, "Crosswalk Marking Field Visibility Study," TechBrief FHWA-HRT-10-067 (October 2010).](https://www.fhwa.dot.gov/publications/research/safety/pedbike/10067/10067.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072 (July 2018), Table 3 (page 32). Gives a crash factor of 0.52 from Chen, L. et al. (2012).](https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf) The original study was not read.
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Zegeer, C. et al., *Safety Effects of Marked Versus Unmarked Crosswalks at Uncontrolled Locations: Final Report and Recommended Guidelines*, FHWA-HRT-04-100 (2005).](https://www.fhwa.dot.gov/publications/research/safety/04100/04100.pdf)
