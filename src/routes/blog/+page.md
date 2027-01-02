---
title: Blog
description: Plain-language posts about why streets work the way they do, what you can do about yours, and how the Commonway System is made.
date: 2026-08-29
hideTitle: true
wide: true
llms: The Commonway System blog. Plain-language, cited posts about speed, traffic, crossings and getting a street fixed, plus posts on how the guidebook is made. Topics are shown as transit lines and posts as stops.
---

<script>
  import { page } from '$app/state'
  import BlogHome from '$lib/theme/components/blog/BlogHome.svelte'
  import JsonLd from '$lib/theme/components/JsonLd.svelte'
  import { buildBlogSchemas } from '$lib/theme/schema/blog.js'
  const blogSchemas = buildBlogSchemas(fm, page.data.blogPosts)
</script>

<JsonLd schemas={blogSchemas} />

<BlogHome />
