import type { Facet, Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Bike Highway, COL-BHG-04. Bikeway on the left, walking path on the right.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline: Washington's desirable 12 ft path with a 2 ft unpaved shoulder
//     each side [2]. No outer land is drawn; the manual sets no right of way.
//   NACTO: 15 ft bikeway for up to 400 riders in the peak hour, 2 ft clear
//     each side [3] (not reopened; from research notes). The 4 ft planted strip
//     and 6 ft walking path are typical, not NACTO's.
//   Complete Streets (city and county guides): Minneapolis's 12 ft bikeway
//     beside a walking path, 2 ft clear [4]; an 8 ft walking path, Seattle's
//     figure for very high use [5] (Minneapolis gives 6 to 8 [4]); the 6 ft
//     strip between them is Montgomery County's bike and walking buffer [6].
//   Commonway System (docs/decisions.md): 14 ft bikeway, own walking path in
//     towns and suburbs, underpass encouraged at bigger streets. Worked out or
//     typical: 8 ft walking path (within 6 to 8 [5]), 6 ft planted strip,
//     3 ft verges.
//   Dutch: the Province of Utrecht's 4.00 m two-way bike path and wanted
//     1.50 m clear verge [7]; the 2.00 m walking strip is Flemish [8].
// Also typical, not sourced: the street's place and widths, tree, light, bench
// and sign spacing.

export const trees = { type: 'tree' as const, spacing: 30, start: 15 }
export const lights = { type: 'street-light' as const, spacing: 80, start: 10 }

export const sh = (id: 'sh-l' | 'sh-r', width: number, over: Partial<Segment> = {}): Segment =>
  ({ id, type: 'verge', width, label: 'Clear shoulder', shortLabel: 'Shoulder', ...over })
export const strip = (width: number, items: Segment['items'] = [trees, lights]): Segment =>
  ({ id: 'sp', type: 'verge', width, label: 'Planted strip', shortLabel: 'Planting', items })
export const walk = (width: number, over: Partial<Segment> = {}): Segment =>
  ({ id: 'wk', type: 'sidewalk', width, label: 'Walking path', shortLabel: 'Walking', ...over })

export const total = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10

export const path = (segments: Segment[], features: StreetFeature[] = [], frontage: StreetConfig['frontage'] = { left: 'woods', right: 'lawn' }): StreetConfig => ({
  kind: 'street',
  length: 240,
  curbless: true,
  frontage,
  segments,
  features,
  sections: [{ id: 'm', label: 'On the path', at: 60 }],
})

export type CrossingId = 'street' | 'underpass' | 'beacon' | 'bridge'

/** The "What it crosses" choice, shared with the Multi-Use Trail. */
export const crossingFacet: Facet = {
  id: 'crossing',
  label: 'What it crosses',
  options: [
    { id: 'street', label: 'Quiet street', advice: 'preferred' },
    { id: 'underpass', label: 'Underpass', advice: 'preferred' },
    { id: 'beacon', label: 'Red light and island' },
    { id: 'bridge', label: 'Bridge', advice: 'discouraged', note: 'The Commonway System discourages a bridge over the road, since the climb is longer. Use one only where an underpass won\'t work.' },
  ],
  why: { href: '#crossings', label: 'Crossings' },
}

export const crossingFeatures: Record<CrossingId, StreetFeature[]> = {
  street: [{ id: 'xs', type: 'cross-street', at: 120, length: 20, crossStreet: { raised: true, yields: 'road' }, label: 'Raised street crossing' }],
  underpass: [{ id: 'xs', type: 'cross-street', at: 120, length: 44, crossStreet: { grade: 'over' }, label: 'Road passes overhead' }],
  beacon: [
    { id: 'xs', type: 'cross-street', at: 120, length: 34, crossStreet: { refuge: 10, yields: 'road' }, label: 'Road crossing with an island' },
    { id: 'phb', type: 'phb', at: 120 },
  ],
  bridge: [{ id: 'xs', type: 'cross-street', at: 120, length: 44, crossStreet: { grade: 'under' }, label: 'Bridge over the road' }],
}

export const crossingText: Record<CrossingId, string> = {
  street: 'A quiet 20 ft street (30 mph or less, under 9,000 vehicles a day) meets a raised crossing, and drivers yield.',
  underpass: 'A bigger road is raised over the path, which stays nearly level underneath.',
  beacon: 'A bigger road is crossed at a red light (a hybrid beacon), with a 10 ft island. This is fine where an underpass won\'t fit.',
  bridge: 'The path crosses a bigger road on a bridge. This is discouraged: use it only where an underpass won\'t work.',
}

const baseline = path([sh('sh-l', 2), { id: 'pt', type: 'path', width: 12, label: 'Shared path', shortLabel: 'Path', mix: ['cyclist', 'walker', 'cyclist'] }, sh('sh-r', 2)])

const bikeway = (width: number, over: Partial<Segment> = {}): Segment =>
  ({ id: 'pt', type: 'path', width, label: 'Two-way bikeway', shortLabel: 'Bikeway', mix: ['cyclist', 'cyclist'], ...over })

const nacto = path([sh('sh-l', 2), bikeway(15), strip(4), walk(6), sh('sh-r', 2)])
const complete = path([sh('sh-l', 2), bikeway(12), strip(6), walk(8), sh('sh-r', 2)])
const dutch = path([
  sh('sh-l', 4.9, { label: 'Clear verge', shortLabel: 'Verge' }),
  bikeway(13.1, { surface: 'red', marking: 'path-center-white' }),
  walk(6.6, { label: 'Walking strip' }),
  sh('sh-r', 4.9, { label: 'Clear verge', shortLabel: 'Verge' }),
], [], { left: 'field', right: 'field' })

const verge = (id: 'sh-l' | 'sh-r', items: Segment['items']) => sh(id, 3, { label: 'Grass verge', shortLabel: 'Verge', items })

function commonway(walking: 'own' | 'shared', crossing: CrossingId): StreetConfig {
  const near = verge('sh-l', [{ type: 'sign', start: 80 }])
  const far = verge('sh-r', [{ type: 'bench', start: 200 }])
  const segments = walking === 'own'
    ? [near, bikeway(14), strip(6), walk(8), far]
    : [{ ...near, items: [...near.items!, lights] }, bikeway(14, { label: 'Shared path', shortLabel: 'Path', mix: ['cyclist', 'walker', 'cyclist'] }), far]
  return path(segments, crossingFeatures[crossing])
}

function describe(walking: 'own' | 'shared', crossing: CrossingId, c: StreetConfig) {
  const strips = walking === 'own'
    ? 'From one side: a 3 ft grass verge, a 14 ft two-way bikeway, a 6 ft planted strip with trees and lights, an 8 ft walking path and a 3 ft verge.'
    : 'From one side: a 3 ft grass verge, a 14 ft path shared by people walking and biking, and a 3 ft verge. Sharing is fine in open country and highly discouraged in towns and suburbs.'
  return `A bike highway designed for about 20 mph. ${strips} ${crossingText[crossing]} A sign and a bench sit beside the path. Right of way: ${total(c)} ft.`
}

const data: ViewerData = {
  id: 'COL-BHG-04',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'walking',
      label: 'Walking',
      options: [
        { id: 'own', label: 'Own path', advice: 'preferred' },
        { id: 'shared', label: 'Shared with bikes', advice: 'discouraged', note: 'The Commonway System allows sharing in open country only. In towns and suburbs it is highly discouraged: walking and riding speeds differ too much.' },
      ],
      why: { href: '#people-walking', label: 'People walking' },
    },
    crossingFacet,
  ],
  configs: [
    {
      id: 'baseline',
      description: `No US state or federal design for a bike highway was found, so this is Washington State's ordinary shared path: a 2 ft unpaved shoulder, a 12 ft path for walking and biking together and another 2 ft shoulder. Washington calls 12 ft desirable and 10 ft the least. The manual sets no right of way and no crossing is drawn. Paved and shoulder width: ${total(baseline)} ft.`,
      cite: [2],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO's widths for paths. From one side: 2 ft clear, a 15 ft two-way bikeway (for up to 400 riders in the busiest hour), a 4 ft planted strip, a 6 ft walking path and 2 ft clear. NACTO separates walkers on a route like this, but gives no walking or strip width, so those two are typical. No crossing is drawn. Total: ${total(nacto)} ft.`,
      cite: [3],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `City and county guides, not Complete Streets coalition policy. From one side: 2 ft clear, a 12 ft two-way bikeway (Minneapolis), a 6 ft strip between riders and walkers (Montgomery County, Maryland), an 8 ft walking path (Seattle, for very high use) and 2 ft clear. Minneapolis draws no strip, only an edge people can feel. No crossing is drawn. Total: ${total(complete)} ft.`,
      cite: [4, 5, 6],
      config: complete,
    },
    ...(['own', 'shared'] as const).flatMap(walking => (['street', 'underpass', 'beacon', 'bridge'] as const).map((crossing) => {
      const config = commonway(walking, crossing)
      const when: Record<string, string> = { walking, crossing }
      return { id: 'commonway' as const, when, description: describe(walking, crossing, config), cite: walking === 'own' ? [5] : undefined, config }
    })),
    {
      id: 'dutch',
      description: `A Dutch cycle route with a Flemish walking strip, since no Dutch width for a path beside it was found. From one side: a 4.9 ft (1.50 m) clear verge, a 13.1 ft (4.00 m) two-way bike path in red with a white center line, a 6.6 ft (2.00 m) walking strip and another 4.9 ft verge. The bike path and verges are the Province of Utrecht's; the strip is from Flanders, Belgium. Total: ${total(dutch)} ft.`,
      cite: [7, 8],
      config: dutch,
    },
  ],
}

export default data
