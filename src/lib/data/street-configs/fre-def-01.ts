import type { Segment, StreetConfig, StreetFeature, ViewerData, ViewSpec } from '$lib/viewer/types'

// Default (Freeway), FRE-DEF-01. The helpers here are shared with the
// Expressway and Beltway files. Citation numbers are this page's own References.
// Everything is curbless; the left half heads toward the reader.
//   Baseline: Florida's limited-access chapter [10]: 12 ft lanes, 12 ft outside
//     shoulders (10 paved), 8 ft inside (4 paved), 64 ft Interstate median with
//     no barrier, 94 ft from the outer lane edge to the property line. The 36 ft
//     clear zone at 60 mph and up is Florida's [11]. Only 24 ft of grass past
//     the shoulder is drawn, the rest is left off (worked out: 94 - 36 = 58).
//   NACTO and Complete Streets: the baseline unchanged. No NACTO design; the
//     Coalition's exception for roads where some users are barred [13].
//   Commonway System (docs/decisions.md): a median barrier at any width, rumble
//     strips, a sidewalk bridge for the crossing street. Lanes, shoulders and
//     median widths are Florida's [10]; the 26 ft of clear grass is worked out
//     from Washington's 38 ft clear zone at 65 mph [12] less the shoulder.
//     Built-up: 55 mph, Washington's 28 ft clear zone [12], 26 ft median with a
//     concrete barrier [10], walls [14] 140 ft apart so 14 ft walls meet
//     Caltrans' rule of ten times as far apart as they are tall. Planting 10 ft
//     behind a wall is Florida's [10].
//   Dutch: the 2007 national motorway guideline [15]. Lane lines are folded
//     into the strips beside them.
// Typical, not sourced: tree spacing, the bridge's width and place, wall thickness.

export const VIEWS: ViewSpec[] = [
  { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  { id: 'plan', label: 'Top down', kind: 'plan' },
]

/** Right of way in ft, including what isn't drawn. */
export const total = (c: StreetConfig) => Math.round((c.segments.reduce((t, s) => t + s.width, 0) + (c.undrawn ?? [0, 0]).reduce((a, b) => a + b, 0)) * 10) / 10

export const trees = [{ type: 'tree' as const, spacing: 30, start: 15 }]

/** Lanes of one direction, listed left to right. */
export function lanes(side: 'l' | 'r', n: number, width = 12): Segment[] {
  const strips: Segment[] = Array.from({ length: n }, (_, k) => ({
    id: `ln-${side}${k + 1}`,
    type: 'travel-lane' as const,
    width,
    direction: side === 'l' ? 'inbound' as const : 'outbound' as const,
    // A truck in each outer lane.
    ...(k === 0 ? { vehicle: 'truck' as const } : {}),
  }))
  return side === 'l' ? strips : strips.reverse()
}

export const outer = (side: 'l' | 'r', width: number, rumble = false): Segment => ({ id: `so-${side}`, type: 'shoulder', width, label: 'Outside shoulder', shortLabel: 'Shoulder', mix: [], ...(rumble ? { rumble: {} } : {}) })
export const inner = (side: 'l' | 'r', width: number, rumble = false): Segment => ({ id: `si-${side}`, type: 'shoulder', variant: 'inside', width, label: 'Inside shoulder', shortLabel: 'Shoulder', mix: [], ...(rumble ? { rumble: {} } : {}) })
export const grass = (id: string, width: number, label = 'Clear grass', shortLabel = 'Grass'): Segment => ({ id, type: 'verge', width, label, shortLabel })
export const concreteBarrier = (id: string): Segment => ({ id, type: 'divider', width: 2, surface: 'concrete', items: [{ type: 'median-barrier' }], label: 'Concrete barrier', shortLabel: 'Barrier' })
export const cableMedian = (width: number): Segment => ({ id: 'md', type: 'verge', width, items: [{ type: 'guardrail', label: 'Cable barrier' }], label: 'Grass median with cable barrier', shortLabel: 'Cable barrier' })
const wall = (side: 'l' | 'r'): Segment => ({ id: `wl-${side}`, type: 'divider', width: 2, surface: 'concrete', items: [{ type: 'sound-wall' }], label: 'Sound wall', shortLabel: 'Wall' })

/** A street crossing on a bridge, sidewalks and all. */
export const bridge: StreetFeature = { id: 'br', type: 'cross-street', at: 140, length: 44, crossStreet: { grade: 'over' }, label: 'Street bridge with sidewalks' }

export const freeway = (c: Partial<StreetConfig> & { segments: Segment[] }): StreetConfig => ({
  kind: 'street',
  curbless: true,
  length: 300,
  frontage: { left: 'woods', right: 'woods' },
  sections: [{ id: 'm', label: 'Between crossings', at: 60 }],
  ...c,
})

/** Between cities, a wide grass median with a cable barrier. */
export function openRoad(n: 2 | 3): Segment[] {
  const shoulder = n === 2 ? 8 : 12
  return [
    grass('gr-l', 26),
    outer('l', 12, true),
    ...lanes('l', n),
    inner('l', shoulder, true),
    cableMedian(64 - 2 * shoulder),
    inner('r', shoulder, true),
    ...lanes('r', n),
    outer('r', 12, true),
    grass('gr-r', 26),
  ]
}

/** One side of a freeway through a built-up area, from the property line in. */
export function builtSide(side: 'l' | 'r', n: number): Segment[] {
  const strips: Segment[] = [
    { id: `pl-${side}`, type: 'verge', width: 10, items: trees.map(t => ({ ...t, offset: side === 'l' ? 3 : 7 })), label: 'Planting', shortLabel: 'Trees' },
    wall(side),
    grass(`gr-${side}`, 21),
    outer(side, 12, true),
  ]
  return side === 'l' ? [...strips, ...lanes(side, n)] : [...lanes(side, n), ...strips.reverse()]
}

export const builtUp = (n: 2 | 3): Segment[] => [
  ...builtSide('l', n),
  inner('l', 12, true),
  concreteBarrier('md'),
  inner('r', 12, true),
  ...builtSide('r', n),
]

/** Florida's barrier or open-median road, as the baseline draws it. */
export function florida(n: 2 | 3, median: Segment[]): Segment[] {
  return [grass('gr-l', 24), outer('l', 12), ...lanes('l', n), ...median, ...lanes('r', n), outer('r', 12), grass('gr-r', 24)]
}

const baseline = freeway({
  segments: florida(2, [inner('l', 8), grass('md', 48, 'Open grass median', 'Median'), inner('r', 8)]),
  undrawn: [58, 58],
  features: [bridge],
})

const rural = (n: 2 | 3) => freeway({ segments: openRoad(n), undrawn: [56, 56], features: [bridge] })
const urban = (n: 2 | 3) => freeway({ segments: builtUp(n), frontage: { left: 'buildings', right: 'buildings' }, features: [bridge] })

const RUMBLE = 'Rumble strips run beside every paved shoulder, the quieter wavy kind within about 600 ft of homes.'
const commonwayText = (where: 'between' | 'built', n: 2 | 3) => {
  const lanesText = n === 2 ? 'two 12 ft lanes' : 'three 12 ft lanes'
  const widen = n === 3 ? 'A third lane each way is discouraged: 10% more road brings 8 to 10% or more driving. ' : ''
  return where === 'between'
    ? `A freeway between cities at 65 mph, the drawing's assumption; design speed equals the posted limit. ${widen}From one side to the other: trees, mostly not drawn, 26 ft of clear grass, a 12 ft shoulder, ${lanesText} and a ${n === 2 ? 8 : 12} ft inside shoulder, then ${n === 2 ? 48 : 40} ft of grass with a cable barrier, and the same in reverse. ${RUMBLE} A street crosses on a bridge with its sidewalks. Widths are state highway figures. Right of way: ${total(rural(n))} ft.`
    : `Through a built-up area, discouraged and only for a freeway already there, at 55 mph. ${widen}From each property line: a 10 ft planted strip, a 14 ft sound wall, 21 ft of grass, a 12 ft shoulder, ${lanesText} and a 12 ft inside shoulder, with a concrete barrier in the middle. The walls stand 140 ft apart. ${RUMBLE} A street bridge with sidewalks joins the two sides. Widths are state highway figures. Right of way: ${total(urban(n))} ft.`
}

const dutchVerge = (side: 'l' | 'r') => grass(`gr-${side}`, 10.7, 'Obstacle-free verge, part shown', 'Verge')
const dutch = freeway({
  frontage: { left: 'field', right: 'field' },
  undrawn: [21, 21],
  segments: [
    dutchVerge('l'),
    outer('l', 11),
    ...lanes('l', 2, 11.1),
    { ...inner('l', 2.6), label: 'Inside paved strip', shortLabel: 'Paved strip' },
    grass('md', 76.8, 'Open grass median', 'Median'),
    { ...inner('r', 2.6), label: 'Inside paved strip', shortLabel: 'Paved strip' },
    ...lanes('r', 2, 11.1),
    outer('r', 11),
    dutchVerge('r'),
  ],
})

export const WHERE_FACET = {
  id: 'where',
  label: 'Where',
  options: [
    { id: 'between', label: 'Between cities', advice: 'preferred' as const },
    { id: 'built', label: 'Built-up area', advice: 'discouraged' as const, note: 'Freeways are discouraged inside a city or built-up area. This shows one already there: look first at removing it or capping it.' },
  ],
  why: { href: '#where-to-build-and-where-not-to', label: 'Where to build' },
}

export const LANES_FACET = {
  id: 'lanes',
  label: 'Lanes each way',
  options: [
    { id: 'two', label: 'Two', advice: 'preferred' as const },
    { id: 'three', label: 'Three', advice: 'discouraged' as const, note: 'Widening is the last option, after pricing, transit and a connected street network. 10% more road brings 8 to 10% or more driving within 3 to 10 years.' },
  ],
  why: { href: '#adding-lanes', label: 'Adding lanes' },
}

const data: ViewerData = {
  id: 'FRE-DEF-01',
  views: VIEWS,
  facets: [WHERE_FACET, LANES_FACET],
  configs: [
    {
      id: 'baseline',
      description: `A rural Interstate on Florida's figures, at 65 mph, the drawing's assumption. From one side to the other: 24 ft of clear grass, a 12 ft shoulder, two 12 ft lanes, an 8 ft inside shoulder, 48 ft of open grass with no barrier, then the same in reverse. A street crosses on a bridge. Florida asks for 94 ft from the outer lane to the property line, so most of each edge is not drawn. Right of way: ${total(baseline)} ft.`,
      cite: [10, 11],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO gives no design for this road, so this drawing repeats the baseline: a 24 ft clear grass edge, a 12 ft shoulder, two 12 ft lanes, an 8 ft inside shoulder and a 48 ft open median each side of the center, at 65 mph, with a street bridge. Taking a freeway out altogether is a separate choice, covered by the Freeway removal strategy. Right of way: ${total(baseline)} ft.`,
      link: { href: '/retrofits/network/freeway-removal/', label: 'Freeway removal' },
      config: baseline,
    },
    {
      id: 'complete-streets',
      description: `This repeats the baseline. The National Complete Streets Coalition's model policy excepts corridors where some users are barred, such as Interstate freeways, and gives no freeway widths. The exception does not excuse serving the people who are allowed. From one side to the other: clear grass, shoulder, two 12 ft lanes, inside shoulder, 48 ft open median, then the same in reverse, at 65 mph, with a street bridge. Right of way: ${total(baseline)} ft.`,
      cite: [13],
      config: baseline,
    },
    ...(['between', 'built'] as const).flatMap(where => ([['two', 2], ['three', 3]] as const).map(([id, n]) => ({
      id: 'commonway' as const,
      when: { where, lanes: id },
      description: commonwayText(where, n),
      cite: where === 'between' ? [10, 12] : [10, 12, 14],
      config: where === 'between' ? rural(n) : urban(n),
    }))),
    {
      id: 'dutch',
      description: `A Dutch motorway at 75 mph (120 km/h), from the 2007 national guideline. A 2019 edition exists but could not be read. From one side to the other: a 31.7 ft (9.65 m) obstacle-free verge, partly drawn, an 11 ft shoulder with its line, two lanes of 11.1 ft including lines (10.8 ft, 3.30 m, between them), a 2.6 ft paved strip and 76.8 ft (23.4 m) of open grass, then the same in reverse. No barrier is needed at this median width. Clear edge to clear edge: ${total(dutch)} ft. That is not a property line.`,
      cite: [15],
      config: dutch,
    },
  ],
}

export default data
