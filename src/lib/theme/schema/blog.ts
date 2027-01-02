import type { Blog, WithContext } from 'schema-dts'
import { SITE_URL } from '$lib/site.js'
import type { BlogPostMeta } from '$lib/blog-lines.js'

// The blog index's JSON-LD, rendered by src/routes/blog/+page.md, never by
// schema/page.ts (see the note there).
export function buildBlogSchemas(fm: Record<string, any>, posts: BlogPostMeta[]): WithContext<Blog>[] {
  return [{
    '@context': 'https://schema.org',
    '@type': 'Blog',
    'name': fm.title,
    ...(fm.description ? { description: fm.description } : {}),
    'blogPost': posts.map(post => ({
      '@type': 'BlogPosting',
      'headline': post.title,
      'url': `${SITE_URL}${post.routePath}`,
      'datePublished': post.date,
      ...(post.image ? { image: `${SITE_URL}${post.image}` } : {}),
    })),
  }]
}
