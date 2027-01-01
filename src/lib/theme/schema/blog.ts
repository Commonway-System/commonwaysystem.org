import type { Blog, WithContext } from 'schema-dts'
import { SITE_URL } from '$lib/site.js'
import { getBlogPosts } from '../blog.js'

// The blog index's JSON-LD, rendered by src/routes/blog/+page.md, never by
// schema/page.ts (see the note there).
export function buildBlogSchemas(fm: Record<string, any>): WithContext<Blog>[] {
  return [{
    '@context': 'https://schema.org',
    '@type': 'Blog',
    'name': fm.title,
    ...(fm.description ? { description: fm.description } : {}),
    'blogPost': getBlogPosts().map(post => ({
      '@type': 'BlogPosting',
      'headline': post.title,
      'url': `${SITE_URL}${post.routePath}`,
    })),
  }]
}
