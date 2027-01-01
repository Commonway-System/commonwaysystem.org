---
title: Retrofit Strategy Index
description: "Every Retrofit Strategy in the Commonway System, grouped by scale: Network, Corridor, and Intersection."
date: 2026-09-03
llms: Index of every Retrofit Strategy in the Commonway System, grouped by scale (Network, Corridor, Intersection). A Retrofit Strategy describes how to move an existing street toward a Pattern.
---

<script>
  import { page } from '$app/state'
  import { IndexControls, IndexGroup } from '$lib/theme/components'
  import { IndexState } from '$lib/theme/index-state.svelte'

  // The cards come from each strategy page's own frontmatter (+page.server.ts).
  const index = new IndexState(page.data.index)
</script>

Ways to move an existing street toward one of the [Patterns](/patterns/). [How to read a retrofit strategy](/guide/how-to-read-a-retrofit-strategy/) explains each part of an entry.

<IndexControls index={index} />

<IndexGroup index={index} group="network">

## Network level strategies

Network strategies change how an area functions as a whole, typically by restricting motor vehicle through-traffic without changing any single street's underlying topology classification.

</IndexGroup>

<IndexGroup index={index} group="corridor">

## Corridor level strategies

Corridor strategies change a single street segment's cross-section: lane count, lane width, curb use, or surface. Most can move through the construction spectrum starting from paint and temporary materials.

</IndexGroup>

<IndexGroup index={index} group="intersection">

## Intersection level strategies

Intersection strategies change how a single intersection controls conflicting movements. Several of these require real construction from the outset and can't be meaningfully piloted with temporary materials.

</IndexGroup>
