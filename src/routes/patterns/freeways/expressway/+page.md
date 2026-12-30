---
title: Expressway
description: "A fast divided highway that limits access but keeps some intersections at road level."
patternId: FRE-EXP-02
ratings:
  - status: recommended
    where: between cities
  - status: situational
    where: in cities and built-up areas
date: 2026-08-29
llms: "A fast divided highway that limits access but keeps some intersections at road level. Encouraged between cities and discouraged inside them; the intersections are where the danger is."
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A fast divided highway that limits access but keeps some intersections at road level.<Citation index={1} /> It sits between a [freeway](/patterns/freeways/default/), which has none, and an [Arterial](/patterns/arterials/default/).

<PatternViewer image={fm.image} title={fm.title} classification="freeway" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" />

Undeveloped, Compact, and Urban are edge cases. Core is an unlikely pairing.

</div>

## Design notes

### Where it belongs

Encouraged between cities, for long trips. Discouraged inside a city or built-up area, where a fast road with street-level crossings puts people walking and biking at the most risk. The full rule is on [Default (Freeway)](/patterns/freeways/default/).

Coming into town, it has to become something else: a slower street, through a [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/).

### Access points decide how safe it is

An Iowa State University report says an expressway with fewer than five access points a mile can have crash rates close to a freeway's, at moderate traffic.<Citation index={2} /> Going all the way to a freeway can double the cost of building it, or more.<Citation index={2} />

So the cheapest safety step is to have fewer places to turn. Close driveways, send side roads to a shared entrance, and allow no new ones.

### Intersections are the weak point

Most are two-way stops, where side road drivers have to cross several fast lanes. In Iowa, across 644 rural intersections, crashes became more frequent and more severe as side road traffic grew.<Citation index={2} /> Nebraska found side crashes 71% more frequent where the main road had four divided lanes than where it had two lanes.<Citation index={3} /> The original Nebraska study was not read.

What to do, in the order to consider them. The order is the Commonway System's own:

1. **Close it**, where drivers have another way nearby and people walking and biking keep a way across.
2. **Build a [roundabout](/patterns/intersections/roundabout/).** It slows every driver, so it is the first choice where the road nears a town or slows down.
3. **Turn it into a U-turn design**, on open rural stretches, once written reasons show a roundabout won't work. On a road that is already wide and divided, a [Restricted Crossing U-Turn](/patterns/intersections/restricted-crossing-u-turn/) stops side road drivers from crossing all the lanes at once. In Minnesota, crashes that killed or seriously injured someone fell 69% at 25 of them, while rear-end crashes doubled.<Citation index={4} />
4. **Build an [interchange](/patterns/intersections/grade-separated-interchange/)** last, where the traffic justifies the cost.

A traffic signal is a last resort. It asks drivers at highway speed to stop, and needs the written reasons set out on [Signal](/patterns/intersections/signal/).

### Crossing on foot or by bike

At 40 mph or more, a crossing needs a red light, a roundabout or an underpass, never paint or a flashing beacon alone. On an expressway the underpass is usually the best of the three. See [Midblock Crossing](/patterns/intersections/midblock-crossing/).

### Speed

Design speed equals the posted limit, as on every road. If the limit drops, the road has to change with it. See [Design Speed](/guide/design-speed/).

## Related patterns

<div class="cw-links">

- [Default (Freeway)](/patterns/freeways/default/) <IdPill id="FRE-DEF-01" /> (no intersections at all)
- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (what it becomes in town)
- [Restricted Crossing U-Turn](/patterns/intersections/restricted-crossing-u-turn/) <IdPill id="INT-RCU-13" /> (for the side roads that stay open)
- [Grade-Separated Interchange](/patterns/intersections/grade-separated-interchange/) <IdPill id="INT-GSI-10" /> (the most expensive fix)
- [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> (a last resort on a road this fast)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 1C.02, definition of an expressway.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Center for Transportation Research and Education, Iowa State University, *Rural Expressway Intersection Synthesis of Practice and Crash Analysis*, project 03-157 (October 2004), PDF pages 14, 15 and 86 to 100.](https://ctre.iastate.edu/wp-content/uploads/2018/03/expressway.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Federal Highway Administration, *Field Evaluation of a Restricted Crossing U-Turn Intersection*, FHWA-HRT-11-067 (June 2012), PDF pages 9.](https://www.fhwa.dot.gov/publications/research/safety/hsis/11067/11067.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Minnesota Department of Transportation, *Traffic Safety Evaluation at Reduced Conflict Intersections in Minnesota*, MN 2021-22 (August 2021), PDF pages 9 to 18.](https://www.dot.mn.gov/trafficeng/safety/docs/reduced-conflict-intersection-safety-eval-2021.pdf)
