---
title: Media Gallery
description: Every external video, podcast, and article the Commonway System references, filterable by type, source, and topic.
date: 2026-09-04
wide: true
llms: Index of every external media item (video, podcast, article) the Commonway System references, filterable by media type, source, and topic. Each item is also cross-linked to the Pattern, Retrofit Strategy, or Guide page it relates to.
---

<script>
  import { page } from '$app/state'
  import { MediaFilters, MediaGallery } from '$lib/theme/components'
  import JsonLd from '$lib/theme/components/JsonLd.svelte'
  import { buildMediaGallerySchemas } from '$lib/theme/schema/media.js'
  const mediaSchemas = buildMediaGallerySchemas(fm, page.data.mediaItems)
</script>

<JsonLd schemas={mediaSchemas} />

External videos, podcasts, and articles related to Commonway System content: real examples, explainers, interviews, and news coverage from outside the guidebook. Each item's blurb explains how it relates to Commonway System content, not a neutral summary of the item itself, and its endorsement label says whether the Commonway System agrees with it, includes it for background only, or includes it as a counterexample.

<MediaFilters variant="mobile" />

<MediaGallery />
