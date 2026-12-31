---
title: "Two-Stage Turn Queue Box"
description: "A marked box at the far side of an intersection where people biking wait, so they can turn left in two straight crossings instead of merging across car traffic."
patternId: ELM-TSQ-43
status: situational
image: /patterns/elm-tsq-43-two-stage-turn-queue-box.png
date: 2026-08-31
llms: "A marked box at the far side of an intersection where people biking wait, so they can turn left in two straight crossings instead of merging across car traffic."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-tsq-43'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A marked box at the far side of an intersection where people biking wait, so they can turn left in two straight crossings instead of merging across car traffic.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

To turn left the way a car does, a rider has to merge across one or more lanes. A two-stage box removes the merge: ride straight across on green, stop in the box, turn to face the new direction, and cross again on the next green.<Citation index={1} />

The price is a second wait at the signal.

## Key considerations

### Where it fits

- At signals where the left turn would cross through traffic and there is no separate left turn phase for bikes.<Citation index={2} />
- With buffered or protected lanes, where merging out of the lane is hard or impossible.<Citation index={1} />
- At a [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" />, the corner does the same job.<Citation index={2} />

### Placement and markings

- The box sits out of the path of moving traffic, between the through movement and the parallel crosswalk, or in the shadow of an island or parking lane.<Citation index={3} />
- At least one bike symbol and one arrow, inside a solid white line on all sides.<Citation index={3} />
- Green paving is optional. Where used, it fills the whole box.<Citation index={3} />
- Where drivers turning on red would pass through the box, turns on red from that street are banned at all times.<Citation index={3} />
- If the second-stage signal waits to detect riders, it must detect them without a button.<Citation index={3} />

Size is set by judgment, big enough for the riders expected at the busiest hour.<Citation index={3} /> Washington, DC, uses at least 4 by 4 ft.<Citation index={2} />

### Evidence

The federal review of trial installations judged the box a success for how riders moved: most turned in two stages, in or mostly in the box. It saw low risk. It gives no crash figure.<Citation index={4} />

Many riders may not use it. A Massachusetts study (14 approaches with boxes, 6 without, at six intersections) found much lower use than earlier studies, and suggests boxes where many riders turn left by way of crosswalks and there is no protected left turn.<Citation index={5} /> At two boxes in Charlottesville, Virginia, 57 to 100% of approaching riders used them improperly, though not necessarily unsafely.<Citation index={6} />

## Related patterns

<div class="cw-links">

- [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" /> (builds the two-stage turn into the corner)
- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />
- [Bike Box](/patterns/elements/bike-box/) <IdPill id="ELM-BKB-42" /> (a waiting space ahead of cars)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01, Section 1520.06(3), "Two-Stage Bicycle Turn Boxes."](https://wsdot.wa.gov/publications/manuals/fulltext/M22-01/1520.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [District Department of Transportation (Washington, DC), *Bicycle Facility Design Guide*, Version 2 (2020), two-stage turn queue boxes.](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9E.11, "Two-Stage Bicycle Turn Boxes."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [FHWA, Interim Approval IA-20, optional use of two-stage bicycle turn boxes.](https://mutcd.fhwa.dot.gov/resources/interim_approval/ia20/index.htm)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [UMass Transportation Center, "Effectiveness of Two-stage Turn Queue Boxes in Massachusetts: A Comparison with Bike Boxes," project summary.](https://www.umasstransportationcenter.org/umtc/MassDOT-Innovation-Series.asp) Only the summary was read.
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Virginia Transportation Research Council, report 19-R17 (2019).](https://vtrc.virginia.gov/reports/all-reports/19-r17/) Only the report summary was read.
