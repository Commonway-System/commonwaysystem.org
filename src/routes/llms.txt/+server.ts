import { getSitePages } from '$lib/server/content.js'
import { SITE_URL, markdownPath } from '$lib/site.js'

// Prerendered to a plain static file, same as robots.txt, generated from
// every +page.md's frontmatter at build time. Add a page, it shows up here
// automatically; nothing to hand-maintain.
export const prerender = true

const SECTION_LABELS: Record<string, string> = {
  guide: 'Guide',
  patterns: 'Patterns',
  retrofits: 'Retrofits',
  media: 'Media',
  references: 'Reference',
  blog: 'Blog',
  about: 'About',
}

function sectionOf(routePath: string): string {
  if (routePath === '/')
    return ''
  return routePath.split('/').filter(Boolean)[0] ?? ''
}

export function GET() {
  const pages = getSitePages().filter(page => !page.utility && !page.partOf)

  // Pages flagged llmsOptional (stub/placeholder content) go in their own
  // "## Optional" section at the end, per the llms.txt spec's convention
  // for lower-priority links a context-constrained reader can skip,
  // instead of their normal section.
  const optionalPages = pages.filter(page => page.llmsOptional)
  const mainPages = pages.filter(page => !page.llmsOptional)

  const sections = new Map<string, typeof pages>()
  for (const page of mainPages) {
    const key = sectionOf(page.routePath)
    if (!sections.has(key))
      sections.set(key, [])
    sections.get(key)!.push(page)
  }

  function bullet(page: (typeof pages)[number]) {
    const summary = page.llms ?? page.description ?? page.title
    return `- [${page.title}](${SITE_URL}${markdownPath(page.routePath)}): ${summary}`
  }

  const lines: string[] = [
    '# Commonway System',
    '',
    '> A Pattern Language for Roads and Streets. One system, grounded in what\'s proven.',
    '',
    'The Commonway System (CS) organizes established transportation design knowledge, from NACTO\'s guides to Dutch Sustainable Safety and Vision Zero research, into a single, cross-referenced pattern language. Every claim traces back to a cited source rather than a credential, and each page opens with a plain-language answer before the technical depth beneath it.',
    '',
    'Every link below is the markdown version of a page. Any page\'s HTML URL has the same content as markdown at the same path with `.md` appended (`/patterns/foo/` becomes `/patterns/foo.md`; the homepage is `/index.md`), and each HTML page advertises it with `<link rel="alternate" type="text/markdown">`.',
    '',
    `The whole guidebook as one markdown file, for loading in a single request: ${SITE_URL}/llms-full.txt`,
    '',
    `The whole guidebook as an Open Knowledge Format (OKF) bundle, one Markdown concept per page with typed front matter and each page's cited sources: ${SITE_URL}/okf/index.md (browsable) or ${SITE_URL}/okf.tar.gz (one download). Each page's JSON-LD is also published on its own at its URL with \`.jsonld\` appended, indexed in ${SITE_URL}/schemamap.xml.`,
    '',
  ]

  const home = sections.get('')
  if (home) {
    for (const page of home) lines.push(bullet(page))
    lines.push('')
    sections.delete('')
  }

  for (const [key, secPages] of sections) {
    lines.push(`## ${SECTION_LABELS[key] ?? key}`, '')
    for (const page of secPages) lines.push(bullet(page))
    lines.push('')
  }

  if (optionalPages.length) {
    lines.push('## Optional', '')
    for (const page of optionalPages) lines.push(bullet(page))
    lines.push('')
  }

  const body = `${lines.join('\n').trimEnd()}\n`

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  })
}
