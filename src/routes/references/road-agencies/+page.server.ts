import { countries, getAgencies, regionCounts } from '$lib/data/agencies/index.js'
import { regionPath } from '$lib/data/agencies/countries.js'
import { renderNational } from '$lib/data/agencies/render.js'
import { getSitePages } from '$lib/server/content.js'
import { pageLastModified } from '$lib/server/page-dates.js'
import { buildDirectorySchema } from '$lib/theme/schema/agencies.js'
import type { PageServerLoad } from './$types'

// The front door's data: counts per state, and the federal agencies as HTML.
// Built here so the page's script never holds any state's agencies.
export const load: PageServerLoad = () => {
  const counts = regionCounts()
  const pages = new Map(getSitePages().map(p => [p.routePath, p]))

  // Fails the build: agencies nobody can reach, or a page with nothing on it.
  const missing = Object.keys(counts).filter(code => !pages.has(regionPath(code)))
  if (missing.length)
    throw new Error(`Road Agency Directory: ${missing.join(', ')} has agencies but no page. Run: node scripts/make-agency-pages.mjs`)
  const wanted = new Set(Object.keys(counts).map(regionPath))
  const empty = [...pages.keys()].filter(path => pages.get(path)?.partOf === '/references/road-agencies/' && !wanted.has(path))
  if (empty.length)
    throw new Error(`Road Agency Directory: no agencies for ${empty.join(', ')}. Delete the page, or fix its folder name (countries.ts, regionSlug)`)

  const places = Object.entries(countries.US.regions)
    .map(([code, name]) => ({ code, name, count: counts[code] ?? 0, href: counts[code] ? regionPath(code) : undefined }))
    .sort((a, b) => a.name.localeCompare(b.name, 'en'))

  return {
    total: getAgencies().length,
    places,
    federalHtml: renderNational('US'),
    directorySchema: buildDirectorySchema(
      pages.get('/references/road-agencies/') ?? {},
      places.filter(p => p.href).map(p => p.code),
      pageLastModified('/references/road-agencies'),
    ),
  }
}
