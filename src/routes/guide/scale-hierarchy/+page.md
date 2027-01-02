---
title: Scale Hierarchy
description: The five scales a Commonway System pattern can exist at, from the whole network down to a single physical element.
date: 2026-08-30
llms: Explains the five-level Commonway System scale hierarchy (Network, Corridor, Segment/Intersection, Facility, Element) and how a pattern's scale relates to its Pattern ID.
---

<script>
  import { Diagram, GuideDiagram, RelatedMedia } from '$lib/theme/components'
  import SceneChoices from '$lib/theme/components/diagrams/SceneChoices.svelte'
  import * as diagrams from '$lib/data/guide-diagrams/scale-hierarchy'
</script>

<SceneChoices data={diagrams.opening} />

<GuideDiagram src="/diagrams/scale-hierarchy-diagram.png" alt="Commonway System scale hierarchy diagram showing five levels: Network, Corridor, Segment or Intersection, Facility, and Element, arranged from top to bottom with arrows connecting each scale, on a clean white background with the text Commonway System Scale Hierarchy" width={1280} height={720} />

Every pattern in the Commonway System exists at one of five scales:

**Network → Corridor → (Segment / Intersection) → Facility → Element**

- **Network.** The whole connected system, or a defined sub-system within it. Patterns here are about topology and system-wide structure rather than any single physical place: a grid versus a radial street layout, how a transit network integrates with the road network, or a classification system itself. You wouldn't stand in one spot and see a Network pattern, you'd see it on a map.
- **Corridor.** A linear stretch of the network connecting two places, often crossing multiple contexts along the way. This is the level where "the road's character changes as it moves from farmland into town" patterns live.
- **Segment or Intersection.** Siblings, not nested; the network is made of segments connected by intersections. This is where most patterns in the system live: a specific stretch of street between two intersections, or the intersection itself. A stretch of transit line between two stations counts too.
- **Facility.** Something that attaches to a segment or intersection rather than being one: a bus shelter, a parking garage, a plaza. Internally complex enough to have its own element-level layout inside it.
- **Element.** The physical components a segment, intersection, or facility is built from: curbs, medians, signage, striping, signals, street trees, lighting.

<Diagram data={diagrams.scales} />

A pattern's ID starts with a prefix naming its Scale: `NET` for Network, `CDR` for Corridor, `FAC` for Facility, `ELM` for Element, and one of `LOC`/`COL`/`ART`/`FRE`/`TRN`/`INT` for Segment/Intersection, the one Scale that divides further: by Functional Classification, plus Transit and Intersections & Crossings. `LOC-BBG-12`, for example, is a Segment/Intersection-scale pattern, specifically a Local one, Bicycle Boulevard. See [Pattern IDs](/guide/pattern-ids/) for the full ten-prefix breakdown. Knowing where a pattern sits on this scale, alongside its classification, is what makes the rest of the Guide, and the diagnostic and process walkthrough still to come, make sense.

<RelatedMedia id="/guide/scale-hierarchy/" />
