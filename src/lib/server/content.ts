import { parse } from 'yaml'

export interface PageMeta {
  /** Always trailing-slashed, e.g. "/guide/", or "/" for home. */
  routePath: string
  title: string
  description?: string
  /** Short plain-language summary for llms.txt. Falls back to description, then title. */
  llms?: string
  /** Lists this page under llms.txt's "## Optional" section (the spec's term for lower-priority links a context-constrained reader can skip), instead of its normal section. For stub/placeholder pages. */
  llmsOptional?: boolean
  /** Utility page (currently /search/): left out of sitemap.xml and llms.txt, and marked noindex by PageLayout. */
  utility?: boolean
  /**
   * The route this page is one of many parts of (a state's page in the Road
   * Agency Directory). It stays in sitemap.xml with its own text, markdown and
   * JSON-LD copies, but is left out of llms.txt, llms-full.txt, the OKF bundle,
   * the Site Map page and the search index's pages: its parent stands for it
   * there, and build-search-index.mjs writes its records.
   */
  partOf?: string
  /** ISO date from frontmatter (the blog index and the site map sort posts by it). */
  date?: string
  /** Pattern ID / Retrofit Strategy ID, when the page has one. */
  patternId?: string
  /** Two or more headings of its own, so it gets the "On this page" bar on phones. */
  hasSections: boolean
  /** Featured image (site-relative path, e.g. "/patterns/foo.png") from frontmatter `image:`. */
  image?: string
  /** Pattern rating from frontmatter: one `status:`, or two labeled `ratings:`. */
  status?: PatternStatus
  ratings?: { status: PatternStatus, where: string }[]
  /** The density chips on the page's own "Typical at" line (Stroad: "Occurs most often at"), in order; empty when it has none. */
  typicalAt: string[]
}

export type PatternStatus = 'recommended' | 'situational' | 'avoid' | 'descriptive'

// Raw source of every +page.md, read at build/dev time. `?raw` bypasses the
// Svelte/markdown compilation pipeline so this stays plain text, not a
// compiled component, and works from a +server.ts endpoint.
const pageModules = import.meta.glob('/src/routes/**/+page.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

function deriveRoutePath(filePath: string): string {
  const rel = filePath.replace(/^\/src\/routes/, '').replace(/\/\+page\.md$/, '')
  return rel === '' ? '/' : `${rel}/`
}

function parseFrontmatter(raw: string): Record<string, unknown> {
  if (!raw.startsWith('---'))
    return {}
  const end = raw.indexOf('\n---', 3)
  if (end === -1)
    return {}
  const yamlText = raw.slice(4, end)
  try {
    return (parse(yamlText) as Record<string, unknown>) ?? {}
  }
  catch {
    return {}
  }
}

function typicalTiers(raw: string): string[] {
  // Stroad, an Avoid pattern, says "Occurs most often at:" instead.
  const line = raw.split('\n').find(l => /^(?:<span [^>]*>Typical at:<\/span>|Occurs most often at:) <DensityChip/.test(l)) ?? ''
  return [...line.matchAll(/<DensityChip tier="(\w+)"/g)].map(m => m[1])
}

/** Every page in the site, derived from the +page.md files themselves, so new pages show up automatically. */
export function getSitePages(): PageMeta[] {
  const pages = Object.entries(pageModules).map(([filePath, raw]) => {
    const fm = parseFrontmatter(raw)
    const routePath = deriveRoutePath(filePath)
    return {
      routePath,
      title: typeof fm.title === 'string' ? fm.title : routePath,
      description: typeof fm.description === 'string' ? fm.description : undefined,
      llms: typeof fm.llms === 'string' ? fm.llms : undefined,
      llmsOptional: fm.llmsOptional === true,
      utility: fm.utility === true,
      partOf: typeof fm.partOf === 'string' ? fm.partOf : undefined,
      date: typeof fm.date === 'string' ? fm.date : undefined,
      patternId: typeof fm.patternId === 'string' ? fm.patternId : undefined,
      // A partOf page's headings come from its component.
      hasSections: typeof fm.partOf === 'string' || (raw.match(/^#{2,3} /gm) ?? []).length >= 2,
      image: typeof fm.image === 'string' ? fm.image : undefined,
      status: typeof fm.status === 'string' ? fm.status as PatternStatus : undefined,
      ratings: Array.isArray(fm.ratings) ? fm.ratings as PageMeta['ratings'] : undefined,
      typicalAt: typicalTiers(raw),
    }
  })
  pages.sort((a, b) => a.routePath.localeCompare(b.routePath))
  return pages
}
