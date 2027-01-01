import { problemsByStrategy, retrofitProblems } from '$lib/data/retrofit-problems.js'
import type { IndexData, IndexEntry } from '$lib/theme/index-types.js'
import { patternScales } from '$lib/theme/scales.js'
import type { ScaleGroup } from '$lib/theme/scales.js'
import { getSitePages } from './content.js'
import type { PageMeta } from './content.js'

// The cards on /patterns/ and /retrofits/, read from each page's frontmatter at
// prerender time, so a title, rating or picture is written in one place and a
// new page gets its card by existing. Anything missing stops the build.

/** Listed in a second section too. It counts once in totals. */
const ALSO_IN: Record<string, string> = { 'FRE-FTR-04': 'transit' }

const DENSITY_TIERS = ['Undeveloped', 'Rural', 'Suburban', 'Compact', 'Urban', 'Core']

const retrofitScales: (ScaleGroup & { folder: string })[] = [
  { key: 'network', label: 'Network', anchor: 'network-level-strategies', classification: 'network', folder: 'network' },
  { key: 'corridor', label: 'Corridor', anchor: 'corridor-level-strategies', classification: 'corridor', folder: 'corridor' },
  { key: 'intersection', label: 'Intersection', anchor: 'intersection-level-strategies', classification: 'intersections', folder: 'intersection' },
]

const publicGroup = ({ folder: _folder, ...group }: ScaleGroup & { folder: string }): ScaleGroup => group
const idNumber = (entry: IndexEntry) => Number(entry.id.split('-').pop())

function collect(section: 'patterns' | 'retrofits', scales: (ScaleGroup & { folder: string })[], facetsOf: (page: PageMeta & { patternId: string }) => Record<string, string[]>): IndexEntry[] {
  const pages = getSitePages().filter(p => p.routePath.startsWith(`/${section}/`) && p.routePath.split('/').length === 5)
  const entries = pages.map((page): IndexEntry => {
    const scale = scales.find(s => s.folder === page.routePath.split('/')[2])
    const { patternId, description } = page
    if (!scale || !patternId || !description)
      throw new Error(`${page.routePath} can't be listed on /${section}/: it needs a known folder, a patternId and a description.`)
    return {
      href: page.routePath,
      id: patternId,
      title: page.title,
      description,
      classification: scale.classification,
      groups: [scale.key, ...(ALSO_IN[patternId] ? [ALSO_IN[patternId]] : [])],
      image: page.image,
      status: page.status,
      ratings: page.ratings,
      facets: facetsOf({ ...page, patternId }),
    }
  })
  return entries.sort((a, b) => scales.findIndex(s => s.key === a.groups[0]) - scales.findIndex(s => s.key === b.groups[0]) || idNumber(a) - idNumber(b))
}

export function getPatternIndex(): IndexData {
  const entries = collect('patterns', patternScales, (page) => {
    const rating = page.ratings?.map(r => r.status) ?? (page.status ? [page.status] : [])
    if (rating.length === 0)
      throw new Error(`${page.routePath} has no status: or ratings: in its frontmatter.`)
    return { rating, at: page.typicalAt }
  })
  return {
    noun: 'patterns',
    nameHint: 'e.g. roundabout, bus',
    groups: patternScales.map(publicGroup),
    facets: [
      {
        key: 'rating',
        legend: 'Rating',
        note: 'A card with no rating on it is Recommended.',
        options: [
          { value: 'recommended', label: 'Recommended' },
          { value: 'situational', label: 'Situational / Discouraged' },
          { value: 'avoid', label: 'Avoid' },
          { value: 'descriptive', label: 'Descriptive' },
        ],
        fold: true,
      },
      {
        key: 'at',
        legend: 'Typical at',
        note: 'How built-up the place is. Only street, freeway, transit and intersection patterns name this, so choosing one leaves out Network, Corridor, Facility and Element patterns.',
        options: DENSITY_TIERS.map(t => ({ value: t, label: t })),
        fold: true,
      },
    ],
    entries,
  }
}

export function getRetrofitIndex(): IndexData {
  const entries = collect('retrofits', retrofitScales, (page) => {
    const problem = problemsByStrategy[page.patternId]
    if (!problem?.length)
      throw new Error(`${page.patternId} has no problem in src/lib/data/retrofit-problems.ts.`)
    return { problem }
  })
  return {
    noun: 'strategies',
    nameHint: 'e.g. road diet, bridge',
    groups: retrofitScales.map(publicGroup),
    facets: [{
      key: 'problem',
      legend: 'What\'s wrong with the street?',
      options: [...retrofitProblems],
    }],
    entries,
  }
}
