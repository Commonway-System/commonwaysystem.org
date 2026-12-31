import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'

// Stormwater Planter, ELM-FTP-20. Citation numbers are this page's own
// References.
//
// Sourced or decided:
//   upright walls and a flat bottom [1]; open-bottom or lined with an
//   underdrain [1][2]; water 6 to 9 in typical [4] (drawn 6); bottom typically
//   4 ft or more [4] (drawn 5); a raised edge at least 4 in high where the drop
//   is more than 6 in, a 3 ft step-out strip beside parked cars and paths
//   across (docs/decisions.md, the page's edge rules).
// TYPICAL, not sourced: the 12 in drop, 1.5 ft of soil over 1 ft of stone, the
//   pipe size, planter and path lengths, the inlet channel across the step-out
//   strip, what a full planter does, lane and sidewalk widths, and the whole
//   typical version.

type Base = 'open' | 'lined'
const EDGE = 0.5 + 1 / 3
const RUNS: [number, number][] = [[4, 36], [44, 76]]
const INLETS = [8, 48]

const plan = (street: boolean): SiteConfig => {
  const areas: SiteArea[] = [
    { id: 'strip', type: 'walk', surface: 'pavers', box: [0, 32, 80, 3], label: 'Step-out strip', rank: 1 },
    { id: 'gap', type: 'walk', box: [36, 35, 8, 6], label: 'Path across', rank: 2 },
    { id: 'end-a', type: 'walk', box: [0, 35, 4, 6] },
    { id: 'end-b', type: 'walk', box: [76, 35, 4, 6] },
    { id: 'walk', type: 'walk', box: [0, 41, 80, 6] },
    // Each planter and the four walls round it.
    ...RUNS.flatMap(([a, b], i): SiteArea[] => {
      const wall = { type: 'walk' as const, surface: 'concrete' as const }
      return [
        { id: `bed${i}`, type: 'planting', box: [a + 0.8, 35.8, b - a - 1.6, 4.4], label: street ? 'Stormwater planter' : 'Planter box', rank: 1 },
        { id: `wall${i}`, ...wall, box: [a, 40.2, b - a, 0.8], label: street ? 'Raised edge' : 'Box wall', rank: 2 },
        { id: `wall${i}-b`, ...wall, box: [a, 35, b - a, 0.8] },
        { id: `wall${i}-c`, ...wall, box: [a, 35.8, 0.8, 4.4] },
        { id: `wall${i}-d`, ...wall, box: [b - 0.8, 35.8, 0.8, 4.4] },
      ]
    }),
    ...(street
      ? INLETS.map((x, i): SiteArea => ({ id: `in${i}`, type: 'rumble', box: [x, 31.5, 1.5, 4.1], label: 'Inlet channel', rank: 1 }))
      : [{ id: 'drain', type: 'rumble' as const, box: [60, 30, 5, 2] as [number, number, number, number], label: 'Storm drain', rank: 1 as const }]),
  ]
  const things: SiteThing[] = [
    { id: 'pl', type: 'shrub', size: 3, at: RUNS.flatMap(([a]) => [6, 11, 16, 21, 26].map(d => [a + d, 38] as [number, number])) },
    ...(street
      ? [{ id: 'flow', type: 'arrow' as const, at: INLETS.map(x => [x + 0.75, 29] as [number, number]), facing: 'down' as const, label: 'Street water in', rank: 1 as const }]
      : [{ id: 'gut', type: 'arrow' as const, at: [[34, 31], [50, 31]] as [number, number][], facing: 'right' as const, label: 'Water runs to the drain', rank: 1 as const }]),
  ]
  return {
    kind: 'site',
    size: [80, 52],
    streets: [{
      id: 'st', along: 'x', at: 0, cast: 'none',
      segments: [
        { id: 'sw-l', type: 'sidewalk', width: 6 },
        { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
        { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
        { id: 'pk', type: 'parking', width: 8, marking: 'none' },
      ],
    }],
    // The street's strips end at 34; its strip below starts there.
    areas,
    things,
    figures: [{ who: 'sedan', at: [23, 30], turn: 270 }, { who: 'sedan', at: [70, 30], turn: 270 }, { who: 'walker', at: [30, 33.5] }, { who: 'walker', at: [58, 44], turn: 270 }],
  }
}

const side = (base: Base): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking lane' },
    { id: 'so', type: 'walk', width: 3, z: 0.5, label: 'Step-out strip', shortLabel: 'Step out' },
    { id: 'w1', type: 'walk', width: 0.5, z: EDGE, layers: [{ id: 'c', what: 'concrete', depth: 3.85 }] },
    { id: 'pl', type: 'planting', width: 5, z: -0.5, label: 'Planter', water: { depth: 0.5 }, layers: [
      { id: 'soil', what: 'soil', depth: 1.5, label: 'Planting soil' },
      { id: 'st', what: 'stone', depth: 1, label: 'Stone' },
    ], ...(base === 'lined' ? { liner: 'all' as const, linerLabel: 'Liner', pipe: { size: 0.5, label: 'Underdrain' } } : { soaks: true }) },
    { id: 'w2', type: 'walk', width: 0.5, z: EDGE, layers: [{ id: 'c', what: 'concrete', depth: 3.85 }] },
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
  ],
  things: [
    { id: 'car', type: 'car', x: 4, on: 'pk' },
    { id: 'g', type: 'grasses', x: 14, on: 'pl', length: 3, size: 1.8 },
  ],
  people: [{ who: 'walker', x: 21.6, on: 'sw' }],
  heights: [
    { id: 'water', x: 15.4, from: -0.5, to: 0, label: 'Water', rank: 1 },
    { id: 'edge', x: 17.4, from: 0.5, to: EDGE, label: 'Raised edge', rank: 1 },
    { id: 'drop', x: 12.3, from: -0.5, to: 0.5, label: 'Drop', rank: 2 },
  ],
  // The same cut moved along the street, to an inlet: a channel crosses the strip and runs down into the planter.
  detail: {
    x: 9.5, z: 0.2, radius: 2.4, label: 'At an inlet',
    cut: {
      x: 2.9, z: -0.2,
      ground: [
        { id: 'd-rd', type: 'road', width: 1.6, z: 0 },
        { id: 'd-ch', type: 'walk', width: 3, z: 0, zEnd: -0.15 },
        { id: 'd-pl', type: 'planting', width: 2, z: -0.5 },
      ],
    },
  },
})

const typicalSide: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking lane', layers: [
      { id: 'a', what: 'asphalt', depth: 0.5 },
      { id: 'g', what: 'gravel', depth: 2 },
    ], pipe: { size: 1.25, x: 6.3, label: 'Storm pipe' } },
    { id: 'so', type: 'walk', width: 3, z: 0.5, label: 'Step-out strip', shortLabel: 'Step out' },
    { id: 'w1', type: 'walk', width: 0.5, z: 1.5, layers: [{ id: 'c', what: 'concrete', depth: 1.5 }] },
    { id: 'pl', type: 'planting', width: 5, z: 1.25, label: 'Planter box' },
    { id: 'w2', type: 'walk', width: 0.5, z: 1.5, layers: [{ id: 'c', what: 'concrete', depth: 1.5 }] },
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
  ],
  things: [
    { id: 'car', type: 'car', x: 4, on: 'pk' },
    { id: 'g', type: 'grasses', x: 14, on: 'pl', length: 3, size: 1.8 },
  ],
  people: [{ who: 'walker', x: 21.6, on: 'sw' }],
}

const entry = (base: Base, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { base }, config: plan(true), cutaway: side(base), description, cite })

const SHARED = 'Water stands 6 in deep in a 5 ft flat bottom between upright walls. A raised edge 4 in high guards the 12 in drop, a 3 ft flat strip lets people step out of parked cars, and a path crosses between planters.'

const data: ViewerData = {
  id: 'ELM-FTP-20',
  views: [
    { id: 'side', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'base',
    label: 'Bottom',
    default: 'open',
    options: [
      { id: 'open', label: 'Open bottom', note: 'An open-bottom planter needs well-draining soil, and removes more runoff than a lined one.' },
      { id: 'lined', label: 'Lined', note: 'A lined planter suits poorly draining or contaminated soil, high groundwater and sites next to buildings.' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical planter box',
      shortLabel: 'Typical',
      config: plan(false),
      cutaway: typicalSide,
      description: 'A typical planter beside a street: a raised box of soil and plants on the sidewalk side of the curb. Its walls stand above the paving and the curb is unbroken, so no street water can get in. It waters and drains only its own soil. Rain on the roadway follows the gutter to a storm drain and drops into a pipe below the street, with whatever it washed off. A 3 ft strip beside the parked cars and a path between the boxes give people a way to the sidewalk. The sizes drawn are typical.',
    },
    entry('open', `An open-bottom stormwater planter. Street water comes through a channel in the step-out strip and soaks into the ground below. ${SHARED} It needs well-draining soil, with at least 2 ft of soil above rock or high groundwater. Typically, once it is full, more water stays in the gutter and runs on to the next drain. The 1.5 ft of soil, the stone and the inlet channel are typical.`, [1, 3, 4]),
    entry('lined', `A lined, or flow-through, stormwater planter. Street water comes through a channel in the step-out strip, filters down through soil and leaves by an underdrain, a pipe under a closed bottom. None of it soaks into the ground. ${SHARED} Typically, once it is full, more water stays in the gutter and runs on to the next drain. The 1.5 ft of soil, the stone, the pipe size and the inlet channel are typical.`, [1, 2, 4]),
  ],
}

export default data
