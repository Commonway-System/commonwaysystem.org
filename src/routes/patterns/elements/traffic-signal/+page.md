---
title: "Traffic Signal"
description: "The red, yellow and green lights at an intersection, with the poles, borders and power that keep them visible and working."
patternId: ELM-TFS-14
status: situational
date: 2026-08-31
image: /patterns/elm-tfs-14-traffic-signal.png
llms: "The red, yellow and green lights at an intersection, with the poles, borders and power that keep them visible and working. Every signal gets yellow reflective borders, and battery backup where outages are common."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-tfs-14'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The red, yellow and green lights at an intersection, with the poles, borders and power that keep them visible and working.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

This page covers the equipment. Whether an intersection should have a signal at all, and how it should be timed, is on [Signal](/patterns/intersections/signal/). There, a signal is a last resort.

Where a signal stays, drivers have to be able to see it early, in sun, in the dark and when the power is out. Good equipment helps with that. It doesn't replace building the intersection as a [protected intersection](/patterns/intersections/protected-intersection/), which is what every signal should have.

## Key considerations

### Where the lights go

Each approach needs at least two lights for the main movement, so one can fail or be hidden by a truck. Lights over the road on the far side of the intersection have been linked to better safety than other positions.<Citation index={1} />

| Part | Dimension |
|---|---|
| Lights for the main movement on each approach | 2 at least |
| Distance past the stop line | 40 to 180 ft |
| Height over the road | 15 ft at least to the bottom |
| Height beside the road, over a sidewalk | 8 ft at least to the bottom |
| Distance from the curb face, if under 15 ft high | 2 ft at least |
| Width of each light | 12 in |

These are federal minimums and ranges. A light 8 in wide is still allowed in a few cases, such as within 120 ft of the stop line on streets of 30 mph or less.<Citation index={1} />

Poles and control boxes stay out of the clear walking space.

### Reflective borders

Put a yellow reflective border around every signal face, kept or new. It outlines the signal at night and still shows in headlights when the power is out. Oregon credits these borders with 15% fewer crashes of all kinds.<Citation index={2} /> That figure comes from Oregon's manual; the study behind it was not read. The federal manual allows the border, 1 to 3 in wide, but doesn't require it.<Citation index={1} />

### Power

A signal with no power is dark. In Toronto, drivers must treat a dark signal as an all-way stop.<Citation index={3} /> Battery backup keeps it running, and is more practical now that LED lights use less power.<Citation index={3} />

- Add battery backup where outages are common.
- Start with signals beside railroad crossings and on main fire routes. That order is the Commonway System's own advice.
- No crash figure for battery backup was found.

### LED lights

Oregon credits LED lights with 17% fewer rear-end crashes than older bulbs. They also give off too little heat to melt snow, and can cause glare at night.<Citation index={2} /> Where snow is common, plan for clearing the lights.

### Cost

Toronto gives $180,000 to $250,000 for a new signal, on an undated page and presumably in Canadian dollars.<Citation index={4} /> Upkeep and power come on top.

## Related patterns

<div class="cw-links">

- [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> (whether to have one, and how it must run)
- [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the first choice instead, where two Collector or Arterial streets meet)
- [Pedestrian Signal](/patterns/elements/pedestrian-signal/) <IdPill id="ELM-PDS-15" /> (the walk light at the same intersection)
- [Bicycle Signal](/patterns/elements/bicycle-signal/) <IdPill id="ELM-BCS-16" /> (the bike light, where turns are heavy)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 4D.05, 4D.06, 4D.08 to 4D.10 and 4E.02.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Oregon Department of Transportation, *Crash Reduction Factor Manual* (reflective signal borders and LED lights).](https://www.oregon.gov/odot/Engineering/ARTS/CRF-Manual.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Toronto, "Signal Power Outages."](https://www.toronto.ca/services-payments/streets-parking-transportation/traffic-management/traffic-signals-street-signs/traffic-signals-in-toronto/signal-power-outages/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of Toronto, "Traffic Lights."](https://www.toronto.ca/services-payments/streets-parking-transportation/traffic-management/traffic-signals-street-signs/types-of-traffic-signals/traffic-lights/)
