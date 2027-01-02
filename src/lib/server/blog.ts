import { parse } from 'yaml'
import { blogLines } from '$lib/blog-lines.js'
import type { BlogLineKey, BlogPostMeta } from '$lib/blog-lines.js'

// Server-only on purpose: the glob holds every post's full text, which used
// to ship to readers. Pages get just the list, from blog/+layout.server.ts.
const postModules = import.meta.glob('/src/routes/blog/*/+page.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

/** Reading time at 225 words a minute, without the script, tags and References. */
function minutesOf(body: string): number {
  const text = body
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/\n## References[\s\S]*$/, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ' ')
  return Math.max(1, Math.round((text.match(/[\w’'-]+/g) ?? []).length / 225))
}

function toPost(filePath: string, raw: string): BlogPostMeta {
  const end = raw.indexOf('\n---', 3)
  const fm = parse(raw.slice(4, end)) as Record<string, unknown>
  const routePath = `${filePath.replace(/^\/src\/routes/, '').replace(/\/\+page\.md$/, '')}/`
  const lines = (Array.isArray(fm.lines) ? fm.lines : []) as string[]
  // A post that is missing one of these would quietly vanish from the map.
  for (const key of ['title', 'description', 'date', 'stop']) {
    if (!fm[key])
      throw new Error(`Blog post ${routePath} has no "${key}" in its frontmatter`)
  }
  if (!lines.length || lines.some(k => !blogLines.some(l => l.key === k)))
    throw new Error(`Blog post ${routePath} needs "lines" from: ${blogLines.map(l => l.key).join(', ')}`)
  return {
    routePath,
    title: String(fm.title),
    description: String(fm.description),
    date: String(fm.date),
    stop: Number(fm.stop),
    // Map order, whatever order the frontmatter lists them in.
    lines: blogLines.filter(l => lines.includes(l.key)).map(l => l.key as BlogLineKey),
    minutes: minutesOf(raw.slice(end + 4)),
    image: typeof fm.image === 'string' ? fm.image : undefined,
  }
}

/** Every post under /blog/, newest first. */
export function getBlogPosts(): BlogPostMeta[] {
  const posts = Object.entries(postModules).map(([file, raw]) => toPost(file, raw))
  const stops = new Set(posts.map(p => p.stop))
  if (stops.size !== posts.length)
    throw new Error('Two blog posts share a "stop" number')
  return posts.sort((a, b) => b.date.localeCompare(a.date) || b.stop - a.stop)
}
