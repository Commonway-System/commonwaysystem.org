import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { type CrossingId, crossingFacet, crossingFeatures, crossingText, lights, path, sh, strip, total, trees, walk } from './col-bhg-04'

// Multi-Use Trail / Greenway, COL-MUT-06. Biking side on the left.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline: Washington's desirable 12 ft path with a 2 ft unpaved shoulder
//     each side [1]. No outer land is drawn; the manual sets no right of way.
//   NACTO: split, 15 ft bikeway for up to 400 riders in the peak hour, 2 ft
//     clear each side [2] (not reopened; from research notes). The 4 ft planted
//     strip and 6 ft walking path are typical, not NACTO's.
//   Complete Streets (a city guide): San Diego's multi-use path, 10 / 2 / 12 /
//     2 / 10 [4].
//   Commonway System (docs/decisions.md): 12 ft shared trail; walkers apart
//     above 300 people in the busiest hour; underpass encouraged at bigger
//     streets. Typical: 9 ft planting, the 2 ft shoulders (Washington's [1]),
//     side by side 6 ft planting and strip with an 8 ft walking path.
//   Dutch: Zeewolde's dike path drawing, 1.00 / 3.00 / 0.10 / 1.50 / 0.10 /
//     1.00 m [5].
// Also typical, not sourced: the street's place and widths, tree, light, bench
// and sign spacing.

type Walking = 'shared' | 'side' | 'painted'

const trail = (width: number, over: Partial<Segment> = {}): Segment =>
  ({ id: 'pt', type: 'path', width, label: 'Shared trail', shortLabel: 'Trail', mix: ['cyclist', 'walker', 'cyclist', 'walker-dress'], ...over })
const bikeSide = (width: number, over: Partial<Segment> = {}): Segment =>
  trail(width, { label: 'Bike path', shortLabel: 'Bikes', mix: ['cyclist', 'cyclist'], ...over })
const plant = (id: 'v-l' | 'v-r', width: number, items: Segment['items'] = [trees]): Segment =>
  ({ id, type: 'verge', width, label: 'Trees and planting', shortLabel: 'Planting', items })
const dust = (over: Partial<Segment> = {}) => sh('sh-r', 2, { surface: 'gravel', label: 'Stone dust shoulder', shortLabel: 'Shoulder', ...over })

const baseline = path([sh('sh-l', 2), trail(12), sh('sh-r', 2)])
const nacto = path([sh('sh-l', 2), bikeSide(15), strip(4), walk(6), sh('sh-r', 2)])
const complete = path([plant('v-l', 10), sh('sh-l', 2), trail(12), sh('sh-r', 2), plant('v-r', 10)])
const edging = (id: string): Segment => ({ id, type: 'divider', width: 0.3, surface: 'concrete', label: 'Edging' })
const dutch = path([
  sh('sh-l', 3.3, { label: 'Verge' }),
  bikeSide(9.8, { surface: 'red', marking: 'none' }),
  edging('ed'),
  walk(4.9, { label: 'Footpath', surface: 'pavers' }),
  edging('ed-r'),
  sh('sh-r', 3.3, { label: 'Verge' }),
], [], { left: 'field', right: 'field' })

function commonway(walking: Walking, crossing: CrossingId): StreetConfig {
  const marker = { type: 'sign' as const, start: 20 }
  const map = { type: 'sign' as const, start: 200 }
  const bench = { type: 'bench' as const, start: 50 }
  const wide = walking === 'side' ? 6 : 9
  const left = plant('v-l', wide, [trees, marker])
  const right = plant('v-r', wide, [trees, bench, map])
  const lit = sh('sh-l', 2, { items: [lights] })
  const middle = {
    shared: [trail(12)],
    side: [bikeSide(12), strip(6), walk(8)],
    painted: [
      bikeSide(5.75, { marking: 'none' }),
      { id: 'ln', type: 'divider' as const, width: 0.5, surface: 'concrete' as const, label: 'Painted line' },
      walk(5.75, { label: 'Walking side', surface: 'asphalt' }),
    ],
  }[walking]
  return path([left, lit, ...middle, dust(), right], crossingFeatures[crossing])
}

const walkingText: Record<Walking, string> = {
  shared: 'From one side: 9 ft of trees and planting, a 2 ft grass shoulder, a 12 ft trail shared by people walking and biking, a 2 ft stone dust shoulder and 9 ft of planting. Sharing is preferred up to 300 people in the busiest hour, or about 200 where half or more walk.',
  side: 'From one side: 6 ft of planting, a 2 ft shoulder, a 12 ft bike path, a 6 ft planted strip with trees and lights, an 8 ft walking path, a 2 ft stone dust shoulder and 6 ft of planting. Preferred above 300 people in the busiest hour, or about 200 where half or more walk.',
  painted: 'One 12 ft trail split by a painted line, between 2 ft shoulders and 9 ft of planting. This is highly discouraged: people need an edge they can feel.',
}

function describe(walking: Walking, crossing: CrossingId, c: StreetConfig) {
  return `A trail designed for about 15 mph. ${walkingText[walking]} ${crossingText[crossing].replaceAll('path', 'trail')} Right of way: ${total(c)} ft.`
}

const data: ViewerData = {
  id: 'COL-MUT-06',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'walking',
      label: 'Walking and biking',
      options: [
        { id: 'shared', label: 'One shared trail' },
        { id: 'side', label: 'Side by side' },
        { id: 'painted', label: 'Painted line', advice: 'highly-discouraged', note: 'The Commonway System highly discourages a painted line as the only divider. People need an edge they can feel.' },
      ],
      why: { href: '#walkers-and-riders', label: 'Walkers and riders' },
    },
    crossingFacet,
  ],
  configs: [
    {
      id: 'baseline',
      description: `Washington State's shared path: a 2 ft unpaved shoulder, a 12 ft path for walking and biking and another 2 ft shoulder. Washington calls 12 ft desirable and 10 ft the least. The manual sets no right of way, and no planting or crossing is drawn. Paved and shoulder width: ${total(baseline)} ft.`,
      cite: [1],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO's widths for paths, with walkers and riders apart. From one side: 2 ft clear, a 15 ft two-way bike path (for up to 400 riders in the busiest hour), a 4 ft planted strip, a 6 ft walking path and 2 ft clear. The strip and walking widths are typical, not NACTO's. For a quiet trail NACTO also allows one shared path 11 ft wide. Total: ${total(nacto)} ft.`,
      cite: [2],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: San Diego's multi-use path. From one side: a 10 ft furnishing zone with trees, a 2 ft shoulder, a 12 ft shared path, a 2 ft shoulder and another 10 ft furnishing zone. San Diego allows 10 ft furnishing zones to shrink to 6 where land is tight. No crossing is drawn. Right of way: ${total(complete)} ft.`,
      cite: [4],
      config: complete,
    },
    ...(['shared', 'side', 'painted'] as const).flatMap(walking => (['street', 'underpass', 'beacon', 'bridge'] as const).map((crossing) => {
      const config = commonway(walking, crossing)
      const when: Record<string, string> = { walking, crossing }
      return { id: 'commonway' as const, when, description: describe(walking, crossing, config), config }
    })),
    {
      id: 'dutch',
      description: `A path on a dike at Zeewolde in the Netherlands, from a 2020 contract drawing. From one side: a 3.3 ft (1.00 m) verge, a 9.8 ft (3.00 m) two-way bike path in red asphalt, a narrow edging, a 4.9 ft (1.50 m) footpath of concrete tiles, another edging and a 3.3 ft verge. Nothing is planted between walkers and riders. It is a short local link, narrower than a main trail. Total: ${total(dutch)} ft.`,
      cite: [5],
      config: dutch,
    },
  ],
}

export default data
