---
title: Pattern Index
description: Every pattern in the Commonway System, grouped by Scale, from the whole Network down to individual Elements.
date: 2026-08-31
llms: Index of every pattern in the Commonway System guidebook, grouped by Scale (Network, Corridor, Segment/Intersection, Facility, Element). The Segment/Intersection scale is listed as Local, Collector and Arterial streets, Freeways, Transit, and Intersections and crossings.
---

<script>
  import { page } from '$app/state'
  import { IndexControls, IndexGroup } from '$lib/theme/components'
  import { IndexState } from '$lib/theme/index-state.svelte'

  // The cards come from each pattern page's own frontmatter (+page.server.ts).
  const index = new IndexState(page.data.index)
</script>

Every pattern in the Commonway System, from whole networks down to single elements. Local street through Intersections are all one Scale; see [Scale Hierarchy](/guide/scale-hierarchy/).

<IndexControls index={index} />

<IndexGroup index={index} group="network">

## Network level patterns

Network patterns describe the shape of a whole street system, or a large part of one. You'd see them on a map, not from the sidewalk: a grid, a tree, the spokes of a wheel.

</IndexGroup>

<IndexGroup index={index} group="corridor">

## Corridor level patterns

Corridor patterns describe a linear stretch of the network connecting two places, often crossing multiple contexts along the way. This is the level where transitions get designed on purpose, a road's character changing as it moves from farmland into town, or a fixed transit alignment shaping a cross-section for miles at a stretch, rather than being left to happen segment by segment with no coordination.

</IndexGroup>

<IndexGroup index={index} group="local">

## Local street patterns

Local streets have many access points and short trips, so holding speeds to 20 mph or less matters more than moving vehicles quickly. Walking and biking come first, then transit, then vehicles and freight.

</IndexGroup>

<IndexGroup index={index} group="collector">

## Collector street patterns

Collectors link local streets to the arterial network, carrying more through traffic while still running past homes and storefronts. The standard speed is 30 mph, or 35 only behind rigid crash-protective separation. A Downtown Thoroughfare is 20 mph, and a Rural Collector can go up to 45. Walking, biking, and transit take priority on most of them; on Rural and Industrial Collectors, vehicles and freight come first.

</IndexGroup>

<IndexGroup index={index} group="arterial">

## Arterial street patterns

Arterials move higher volumes of through traffic over longer distances, so the core rule is separation: no on-street parking or driveway access competing with through movement. Posted speed always matches the road's actual design speed. Transit takes priority here, ahead of people walking and biking.

</IndexGroup>

<IndexGroup index={index} group="freeway">

## Freeway patterns

Freeways are for long trips between cities, and are discouraged inside a city or built-up area. These pages say where one belongs and what it does to the streets around it. Lane widths, curves and ramp layouts are outside the Commonway System's scope.

</IndexGroup>

<IndexGroup index={index} group="transit">

## Transit patterns

Transit patterns are for lines that run on their own way instead of in a street, plus the service with no fixed line at all. Buses, streetcars and light rail that run in a street are with the streets that carry them: [Local Transit](/patterns/local-streets/local-transit/), [Collector Transit](/patterns/collectors/collector-transit/) and [Arterial Transit](/patterns/arterials/arterial-transit/). Commuter rail is [Freeway-scale Transit](/patterns/freeways/freeway-transit/), listed here and with the Freeways. Stations, platforms and shelters are [Facility patterns](#facility-level-patterns).

</IndexGroup>

<IndexGroup index={index} group="intersections">

## Intersections and crossings

Intersections aren't tied to one Functional Classification, since any two street types can meet at a corner. The default is a one-lane roundabout where two Collector-or-larger streets meet. A very busy Arterial-to-Arterial intersection starts from a turbo-roundabout. Signals are a documented last resort, and where a quiet Local street meets a Collector, the default is a continuous sidewalk.

</IndexGroup>

<IndexGroup index={index} group="facility">

## Facility level patterns

Facility patterns describe something that attaches to a segment or intersection rather than being one: a bus shelter, a parking garage, a plaza. Each is internally complex enough to have its own element-level layout inside it.

</IndexGroup>

<IndexGroup index={index} group="element">

## Element level patterns

Element patterns describe the physical components a segment, intersection, or facility is built from: curbs, medians, signage, striping, signals, street trees, lighting. This is the most granular Scale in the system, and the level most other patterns eventually point down to.

</IndexGroup>
