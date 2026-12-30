import type { Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Parkway, ART-PKY-07.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline: the southern George Washington Memorial Parkway, section A: 2 ft
//     paved edges and two 10 ft lanes each way [9]. Its median "varies": 22 ft
//     is the Merritt Parkway's normal width [17]. The 300 ft right of way is
//     also the Merritt's [17]. Path 10 ft with 2 ft shoulders: the trail exists
//     [9], its widths are Washington State's minimums. The 30 ft to the trail
//     is typical; parkland is what's left, mostly not drawn.
//   NACTO (no parkway design; city street guidance on the baseline): 11 ft lanes
//     on the bus route, here the outer ones [19], and an 11 ft path with 2 ft
//     clear [20].
//   Complete Streets (a city guide): Minneapolis, Figure 2.10.1, all sourced,
//     80 ft [18]. The park side is put on the right.
//   Commonway System (docs/decisions.md): one lane each way, 11 ft at 45 mph;
//     12 ft path, 2 ft clear; at least 8 ft from path to road. Inside shoulder
//     4 ft, a freeway figure [21]. Median 40 ft lane edge to lane edge: 17 ft of
//     clear zone each side of a row of trees, worked out from [13]. Outside
//     shoulder 6 ft and verge 11 ft, worked out from the same. Homes side: 6 ft
//     sidewalk and 7 ft one-way bike lane. Parkland strips are typical.
//   Dutch: N280 at Leudal, concept final design [22], slide 5, all sourced.
//     Each tree row (0.50 m) is folded into the verges beside it.
// Not sourced, drawn as typical: the crossing's place, tree spacing.

const trees = (offset?: number) => [{ type: 'tree' as const, spacing: 30, start: 15, offset }]
const total = (c: StreetConfig) => Math.round((c.segments.reduce((t, s) => t + s.width, 0) + (c.undrawn?.[0] ?? 0) + (c.undrawn?.[1] ?? 0)) * 10) / 10

const park = (id: string, width: number): Segment => ({ id, type: 'verge', width, label: 'Parkland', items: trees() })
const grass = (id: string, width: number, label = 'Grass verge'): Segment => ({ id, type: 'verge', width, label, shortLabel: 'Verge' })
const shoulder = (id: string, width: number, inside = false): Segment => ({ id, type: 'shoulder', width, variant: inside ? 'inside' : undefined, mix: [], label: inside ? 'Inside shoulder' : width < 4 ? 'Paved edge' : 'Shoulder', shortLabel: width < 4 ? 'Edge' : 'Shoulder' })
const lane = (id: string, width: number, direction: 'inbound' | 'outbound', extra: Partial<Segment> = {}): Segment => ({ id, type: 'travel-lane', width, direction, ...extra })
const median = (width: number): Segment => ({ id: 'md', type: 'median', width, label: 'Planted median', shortLabel: 'Median', items: trees() })
const trailSide = (id: string): Segment => ({ id, type: 'verge', width: 2, surface: 'gravel', label: 'Clear shoulder', shortLabel: 'Shoulder' })
const trail = (width: number): Segment => ({ id: 'pt', type: 'path', width, marking: 'none', label: 'Two-way path', shortLabel: 'Path' })

function george(outer: number, path: number, parkRight: number): StreetConfig {
  return {
    kind: 'street',
    curbless: true,
    length: 240,
    frontage: { left: 'woods', right: 'woods' },
    undrawn: [95, 51],
    segments: [
      park('pk-l', 20),
      shoulder('sh-l', 2),
      lane('lx-l', outer, 'inbound'),
      lane('ln-l', 10, 'inbound'),
      shoulder('si-l', 2, true),
      median(22),
      shoulder('si-r', 2, true),
      lane('ln-r', 10, 'outbound'),
      lane('lx-r', outer, 'outbound'),
      shoulder('sh-r', 2),
      { id: 'vg-r', type: 'verge', width: 30, label: 'Grass and trees', shortLabel: 'Trees', items: trees() },
      trailSide('tl'),
      trail(path),
      trailSide('tr'),
      park('pk-r', parkRight),
    ],
    sections: [{ id: 'midblock', label: 'Along the road', at: 75 }],
  }
}
const baseline = george(10, 10, 20)
const nacto = george(11, 11, 17)

const strip = (id: string, width: number, items = trees()): Segment => ({ id, type: 'furnishing', width, items, label: 'Planting' })
const walk = (id: string, width: number, label = 'Sidewalk'): Segment => ({ id, type: 'sidewalk', width, label, shortLabel: 'Walk' })
const minneapolis: StreetConfig = {
  kind: 'street',
  length: 240,
  frontage: { left: 'lawn', right: 'woods' },
  segments: [
    walk('sw-l', 6),
    strip('fs-l', 6),
    { id: 'pk', type: 'parking', width: 7 },
    lane('ln-l', 10, 'inbound'),
    lane('ln-r', 10, 'outbound'),
    { id: 'gt', type: 'divider', width: 1, surface: 'concrete', label: 'Gutter' },
    strip('fs-a', 6),
    { ...trail(12), level: 'sidewalk', label: 'Trail', shortLabel: 'Trail' },
    strip('fs-b', 6),
    walk('wk', 8, 'Walking path'),
    strip('fs-r', 8),
  ],
  sections: [{ id: 'midblock', label: 'Along the road', at: 75 }],
}

type Lanes = 'one' | 'two' | 'painted'
type Side = 'park' | 'homes'
const crossing: StreetFeature[] = [
  { id: 'xw', type: 'crosswalk', at: 160, length: 10, detectableWarnings: true, across: ['bk-l', 'vg-l', 'sh-l', 'lx-l', 'ln-l', 'si-l', 'md', 'si-r', 'ln-r', 'lx-r', 'sh-r', 'vg-r', 'tb'] },
  { id: 'hb', type: 'phb', at: 160 },
]

function commonway(lanes: Lanes, side: Side): StreetConfig {
  const bus = { vehicle: 'bus' as const }
  const left: Segment[] = side === 'homes'
    ? [walk('sw-l', 6), { id: 'bk-l', type: 'protected-bike-lane', width: 7, direction: 'inbound' }, grass('vg-l', 11)]
    : [park('pk-l', 10), grass('vg-l', 11)]
  const way = (direction: 'inbound' | 'outbound'): Segment[] => {
    const s = direction === 'inbound' ? 'l' : 'r'
    const strips = lanes === 'one'
      ? [lane(`ln-${s}`, 11, direction, s === 'r' ? bus : {})]
      : [lane(`lx-${s}`, 11, direction, s === 'r' ? bus : {}), lane(`ln-${s}`, 11, direction)]
    return s === 'l' ? strips : strips.reverse()
  }
  return {
    kind: 'street',
    curbless: true,
    length: 240,
    frontage: { left: side === 'homes' ? 'lawn' : 'woods', right: 'woods' },
    segments: [
      ...left,
      shoulder('sh-l', 6),
      ...way('inbound'),
      ...(lanes === 'painted' ? [] : [shoulder('si-l', 4, true), median(32), shoulder('si-r', 4, true)]),
      ...way('outbound'),
      shoulder('sh-r', 6),
      grass('vg-r', 11),
      { id: 'tb', type: 'verge', width: 13, label: 'Trees', items: [...trees(), { type: 'street-light', start: 150, offset: 11 }] },
      trail(12),
      trailSide('tr'),
      park('pk-r', 10),
    ],
    features: crossing,
    sections: [{ id: 'midblock', label: 'Along the road', at: 75 }],
  }
}

const tree = (offset: number): Segment['items'] => [{ type: 'tree', spacing: 30, start: 15, offset }]
const verge = (id: string, width: number, label = 'Verge', items?: Segment['items']): Segment => ({ id, type: 'verge', width, label, items })
const ditch = (id: string, width: number): Segment => ({ id, type: 'ditch', width, label: 'Ditch' })
const dutch: StreetConfig = {
  kind: 'street',
  curbless: true,
  length: 240,
  frontage: { left: 'field', right: 'field' },
  segments: [
    verge('ed-l', 3.6, 'Land edge'),
    ditch('di-l', 12),
    verge('v1', 8.2),
    { id: 'pr', type: 'travel-lane', width: 18, direction: 'both', marking: 'none', label: 'Local road, two-way', shortLabel: 'Local road' },
    verge('v2', 19.8, 'Verge with trees', tree(5.7)),
    lane('ln-l', 12, 'inbound', { marking: 'none' }),
    { id: 'md', type: 'median', width: 9.8, label: 'Grass median', shortLabel: 'Median' },
    lane('ln-r', 12, 'outbound', { marking: 'none' }),
    verge('v3', 19.8, 'Verge with trees', tree(14.1)),
    { id: 'pt', type: 'path', width: 9.8, surface: 'red', marking: 'none', label: 'Bike path', shortLabel: 'Path', mix: ['cyclist', 'cyclist'] },
    verge('v4', 4.9),
    ditch('di-r', 11),
    verge('ed-r', 6.4, 'Land edge'),
  ],
  sections: [{ id: 'midblock', label: 'Along the road', at: 75 }],
}

const laneWords: Record<Lanes, string> = {
  one: 'one 11 ft lane each way',
  two: 'two 11 ft lanes each way, only above about 20,000 vehicles a day,',
  painted: 'two 11 ft lanes each way with only a painted line between the directions, which the Commonway System highly discourages,',
}

const data: ViewerData = {
  id: 'ART-PKY-07',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'lanes',
      label: 'Lanes',
      options: [
        { id: 'one', label: 'One each way', advice: 'preferred' },
        { id: 'two', label: 'Two each way', note: 'Only above about 20,000 vehicles a day. Two each way is the most.' },
        { id: 'painted', label: 'Four, painted line', advice: 'highly-discouraged', note: 'The Commonway System highly discourages this. Nothing stops a head-on crash.' },
      ],
      why: { href: '#scenery-doesnt-slow-drivers', label: 'Why a real median' },
    },
    {
      id: 'side',
      label: 'Left side',
      options: [{ id: 'park', label: 'Parkland', advice: 'preferred' }, { id: 'homes', label: 'Homes' }],
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `The southern George Washington Memorial Parkway in Virginia, pieced together with other sources. From left to right: parkland, a 2 ft paved edge, two 10 ft lanes, a 2 ft edge, a 22 ft grass median, the same roadway the other way, 30 ft of grass and trees, a two-way trail drawn 10 ft wide with 2 ft shoulders, and parkland. The median and total width are the Merritt Parkway's. Posted 45 mph. No crossing is drawn. Much of the parkland is left out of the drawing. Right of way: ${total(baseline)} ft.`,
      cite: [9, 17],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO has no parkway design. This is the baseline with its city street widths applied. From left to right: parkland, a 2 ft paved edge, an 11 ft outer lane for buses, a 10 ft lane, a 2 ft edge, a 22 ft median, the same the other way, 30 ft of grass and trees, an 11 ft path with 2 ft clear on each side, and parkland. NACTO would post city arterials at 35 mph at most. Much of the parkland is not drawn. Right of way: ${total(nacto)} ft.`,
      cite: [2, 19, 20],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Minneapolis's parkway, a slow 20 or 25 mph road beside parkland. From left to right: 6 ft sidewalk, 6 ft planting, 7 ft parking, two 10 ft lanes, one each way, a 1 ft gutter, 6 ft planting, a 12 ft two-way trail, 6 ft planting, an 8 ft walking path and 8 ft planting. No median is drawn, though the guide says there is often one. Its red road surface is not shown. Right of way: ${total(minneapolis)} ft.`,
      cite: [3, 18],
      config: minneapolis,
    },
    ...(['one', 'two', 'painted'] as const).flatMap(lanes => (['park', 'homes'] as const).map((side): ViewerData['configs'][number] => {
      const config = commonway(lanes, side)
      const leftWords = side === 'homes' ? 'a 6 ft sidewalk, a 7 ft one-way bike lane and an 11 ft verge' : '10 ft of parkland and an 11 ft verge'
      const middle = lanes === 'painted' ? '' : ' Between the directions are 4 ft inside shoulders and a 32 ft median with trees.'
      return {
        id: 'commonway',
        when: { lanes, side } as Record<string, string>,
        description: `A 45 mph parkway with ${laneWords[lanes]} and no curbs. From left to right: ${leftWords}, a 6 ft shoulder, the lanes, a 6 ft shoulder, an 11 ft verge, 13 ft of trees, a 12 ft two-way path, 2 ft clear and 10 ft of parkland.${middle} A crosswalk with a pedestrian hybrid beacon crosses to the path. No driveways or parking. Right of way: ${total(config)} ft.`,
        cite: [13, 21],
        config,
      }
    })),
    {
      id: 'dutch',
      description: `The closest Dutch road: the N280 at Leudal, a 50 mph (80 km/h) through road, from a concept design. From left to right: 3.6 ft (1.09 m) land edge, 12 ft (3.65 m) ditch, 8.2 ft (2.50 m) verge, 18 ft (5.50 m) local road, 19.8 ft (6.05 m) verge with trees, 12 ft (3.65 m) lane, 9.8 ft (3.00 m) grass median, 12 ft lane, 19.8 ft verge with trees, 9.8 ft (3.00 m) red bike path, 4.9 ft (1.50 m) verge, 11 ft (3.35 m) ditch and 6.4 ft (1.96 m) land edge. Right of way: ${total(dutch)} ft.`,
      cite: [22],
      config: dutch,
    },
  ],
}

export default data
