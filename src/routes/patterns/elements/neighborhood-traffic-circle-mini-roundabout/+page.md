---
title: "Neighborhood Traffic Circle / Mini-Roundabout"
description: "A small raised or landscaped island placed at the center of a Local-to-Local intersection, around which traffic circulates at low speed, used for calming rather than volume control."
patternId: ELM-NTC-46
ratings:
  - status: recommended
    where: for mini-roundabouts
  - status: situational
    where: for traffic circles
date: 2026-09-03
image: /patterns/elm-ntc-46-neighborhood-traffic-circle-mini-roundabout.png
llms: "A small raised or landscaped island placed at the center of a Local-to-Local intersection, around which traffic circulates at low speed, used for calming rather than volume control, distinct from the sized, engineered Roundabout pattern."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A small raised or landscaped island placed at the center of a Local-to-Local intersection, around which traffic circulates at low speed, used for calming rather than volume control.

<PatternViewer image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Roundabout (Single / Multi-Lane) is sized to the volume it carries and is the default control wherever two Collector-or-higher streets meet; it isn't built for, and doesn't document, the much smaller intervention appropriate at a Local-to-Local intersection. This pattern exists to cover that gap: an intersection too low-volume to need a sized, engineered roundabout, but where an uncontrolled or minimally-controlled crossing still benefits from a physical feature that forces drivers to slow and negotiate rather than proceed straight through at speed.<Citation index={1} /><Citation index={2} />

## Key considerations

- Sizing is deliberately minimal compared to Roundabout, matching Local street volumes and speeds rather than being engineered for Collector-or-higher throughput
- Sightlines around the circle must remain clear for all approaches, since the reduced scale means less margin for landscaping or signage to obstruct a driver's view of crossing traffic
- Emergency vehicle and larger-vehicle turning movements should be checked, since a mountable apron around the circle is often needed to accommodate a fire truck or moving van without requiring a larger footprint for every vehicle
- This pattern doesn't replace right-of-way rules at the intersection; signage or markings should make clear whether existing stop or yield control still applies

## Related patterns

<div class="cw-links">

- [Roundabout (Single/Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the sized, higher-volume analogue governed by different rules)
- [All-Way Stop](/patterns/intersections/all-way-stop/) <IdPill id="INT-AWS-04" /> (a control type this pattern sometimes replaces at a Local intersection)
- [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> (an alternative Local-to-Local calming treatment)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Delaware Department of Transportation, *Traffic Calming Design Manual*, 2025 edition, Section 3D, "Neighborhood Traffic Circles & Mini-Roundabouts."](https://deldot.gov/Publications/manuals/traffic_calming/pdfs/Delaware_TrafficCalmingDesignManual.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [City of Auburn, Alabama, Engineering Services, *Design and Construction Manual*, Appendix J, "Examples of Traffic Calming Measures."](https://static.auburnalabama.org/media/apps/www/engineering-services/publications/design-and-construction-manual/12-30-19-App-J_App-I-Removed_FINAL.pdf)
