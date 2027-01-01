---
title: Blog
description: Research notes, structural decisions, and updates on how the Commonway System gets built, newest first.
date: 2026-08-29
llms: Chronological blog covering research notes, structural decisions, and updates on how the Commonway System guide gets built. Separate from the guide's prescriptive content and from the Release History changelog.
---

<script>
  import { BlogIndex } from '$lib/theme/components'
  import JsonLd from '$lib/theme/components/JsonLd.svelte'
  import { buildBlogSchemas } from '$lib/theme/schema/blog.js'
  const blogSchemas = buildBlogSchemas(fm)
</script>

<JsonLd schemas={blogSchemas} />

Notes on how the Commonway System gets built: research, structural decisions, new patterns as they're added, and corrections when something earlier turns out to be wrong. Newest first.

<BlogIndex />
