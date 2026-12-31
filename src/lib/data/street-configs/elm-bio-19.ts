import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'

// Bioswale, ELM-BIO-19. Citation numbers are this page's own References.
//
// Sourced or decided:
//   bottom 2 to 8 ft [1] (drawn 4), side slopes 4:1 preferred [2], water 6 in
//   deep at most [1], curb cuts at least 18 in wide and 3 to 15 ft apart [2]
//   (drawn 10 ft), 1 to 2% along the channel [1], infiltration only in class A
//   or B soils [2], improved soil or an underdrain in slower ones [1], 5 ft to
//   groundwater [2]; a raised edge 4 in high beside the sidewalk where the drop
//   is more than 6 in (docs/decisions.md, the Stormwater Planter rule).
// TYPICAL, not sourced: the 12 in channel depth, 1.5 ft of planting soil over
//   1 ft of stone, the drain pipe's size, the lane and sidewalk widths, the
//   stone pad's size, and the whole typical version (grass strip, pipe drain).

type Soil = 'well' | 'slow'
const EDGE = 0.5 + 1 / 3
const CUTS = [15, 25, 35, 45, 55, 65, 75]

const plan = (swale: boolean): SiteConfig => {
  // The curb, broken by the 18 in openings.
  const curb: SiteArea[] = []
  if (swale) {
    let x = 0
    for (const [i, c] of [...CUTS, 90.75].entries()) {
      curb.push({ id: `curb${i}`, type: 'walk', box: [x, 32, Math.min(90, c - 0.75) - x, 1] })
      x = c + 0.75
    }
  }
  else {
    curb.push({ id: 'curb0', type: 'walk', box: [0, 32, 90, 1] })
  }
  const things: SiteThing[] = swale
    ? [
        { id: 'in', type: 'arrow', at: CUTS.map(x => [x, 29.4] as [number, number]), facing: 'down', label: 'Curb cuts let water in', rank: 1 },
        { id: 'run', type: 'arrow', at: [[30, 38.5], [60, 38.5]], facing: 'right', label: 'Runs downhill, 1 to 2%', rank: 1 },
        { id: 'pl', type: 'shrub', size: 3, at: [[5, 35.5], [11, 41], [20, 36], [24, 42], [40, 35.5], [42, 42], [50, 36], [56, 41.5], [68, 41], [72, 35.5], [83, 36], [86, 41]] },
      ]
    : [{ id: 'gut', type: 'arrow', at: [[30, 31], [46, 31]], facing: 'right', label: 'Water runs to the drain', rank: 1 }]
  return {
    kind: 'site',
    size: [90, 56],
    streets: [{
      id: 'st', along: 'x', at: 0, cast: 'none',
      segments: [
        { id: 'sw-l', type: 'sidewalk', width: 6 },
        { id: 'fs-l', type: 'furnishing', width: 6 },
        { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
        { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
      ],
    }],
    areas: [
      ...(swale
        ? [
            { id: 'bed', type: 'planting' as const, box: [0, 33, 90, 11.6] as [number, number, number, number], label: 'Bioswale', rank: 1 as const },
            { id: 'bottom', type: 'grass' as const, box: [0, 36.8, 90, 4] as [number, number, number, number] },
            { id: 'edge', type: 'walk' as const, box: [0, 44.6, 90, 0.6] as [number, number, number, number], label: 'Raised edge', rank: 2 as const },
          ]
        : [
            { id: 'bed', type: 'grass' as const, box: [0, 32.6, 90, 12.6] as [number, number, number, number], label: 'Grass strip', rank: 1 as const },
            { id: 'drain', type: 'rumble' as const, box: [61, 30, 5, 2] as [number, number, number, number], label: 'Storm drain', rank: 1 as const },
          ]),
      ...curb,
      { id: 'walk', type: 'walk', box: [0, 45.2, 90, 6] },
    ],
    things,
    figures: [{ who: 'sedan', at: [swale ? 70 : 20, 27], turn: 270 }, { who: 'walker', at: [28, 48.2], turn: 270 }],
    spans: swale ? [{ id: 'wd', from: [80, 32.6], to: [80, 44.6], label: 'Swale width', rank: 1 }] : [],
  }
}

const side = (soil: Soil): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'rd', type: 'road', width: 8, z: 0, label: 'Street' },
    { id: 'bs', type: 'planting', width: 12, z: 0.5, label: 'Bioswale', channel: { depth: 1, bottom: 4 }, water: { depth: 0.5 }, layers: [
      { id: 'soil', what: 'soil', depth: 1.5, label: soil === 'well' ? undefined : 'Improved soil' },
      { id: 'st', what: 'stone', depth: 1 },
    ], ...(soil === 'well' ? { soaks: true } : { pipe: { size: 0.5, label: 'Underdrain' } }) },
    { id: 'edge', type: 'walk', width: 0.5, z: EDGE, layers: [{ id: 'c', what: 'concrete', depth: 1 }] },
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
  ],
  things: [
    { id: 'g1', type: 'grasses', x: 11, on: 'bs', length: 2, size: 1.6 },
    { id: 'g2', type: 'grasses', x: 18.6, on: 'bs', length: 1.8, size: 1.8 },
  ],
  people: [{ who: 'walker', x: 25, on: 'sw' }],
  heights: [
    { id: 'water', x: 14, from: -0.5, to: 0, label: 'Water', rank: 1 },
    { id: 'edge', x: 21.2, from: 0.5, to: EDGE, label: 'Raised edge', rank: 1 },
  ],
  slopes: [{ id: 's', on: 'bs', label: 'Side slope', rank: 1 }],
  // Cut the same way, but through one of the openings in the curb.
  detail: {
    x: 8, z: 0.1, radius: 1.5, label: 'At a curb cut: no curb',
    cut: {
      x: 2.6, z: -0.1,
      ground: [
        { id: 'd-rd', type: 'road', width: 2, z: 0 },
        { id: 'd-ap', type: 'road', width: 1.4, z: 0, zEnd: -0.35 },
        { id: 'd-bed', type: 'grass', width: 2, z: -0.35 },
      ],
    },
  },
})

const typicalSide: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'rd', type: 'road', width: 8, z: 0, label: 'Street', layers: [
      { id: 'a', what: 'asphalt', depth: 0.5 },
      { id: 'g', what: 'gravel', depth: 2 },
    ], pipe: { size: 1.25, x: 6.5, solid: false, label: 'Storm pipe' } },
    { id: 'bs', type: 'grass', width: 12.5, z: 0.5, label: 'Grass strip' },
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
  ],
  people: [{ who: 'walker', x: 23.5, on: 'sw' }],
  heights: [{ id: 'curb', x: 9.2, from: 0, to: 0.5, label: 'Curb', rank: 1 }],
}

const entry = (soil: Soil, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { soil }, config: plan(true), cutaway: side(soil), description, cite })

const data: ViewerData = {
  id: 'ELM-BIO-19',
  views: [
    { id: 'side', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'soil',
    label: 'Soil',
    default: 'well',
    options: [
      { id: 'well', label: 'Drains well' },
      { id: 'slow', label: 'Drains slowly' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, grass and a pipe',
      shortLabel: 'Typical',
      config: plan(false),
      cutaway: typicalSide,
      description: 'A typical street with a curb and a pipe drain. Rain runs off the roadway, follows the gutter to a storm drain and drops into a pipe below the street, along with whatever it washed off the pavement. A flat grass strip behind the 6 in curb lies between the street and the sidewalk, but the curb is unbroken, so street water never reaches it. The pipe sends the runoff straight to a storm sewer or waterway, unfiltered. The side view cuts across the street; the plan shows the drain.',
      cite: [1],
    },
    entry('well', 'A bioswale, a sloped planted channel, sits between the street and the sidewalk. Street water comes in through curb cuts 18 in wide, here 10 ft apart, and runs gently downhill at 1 to 2%. The flat bottom is 4 ft wide, the sides slope 4:1, and water stands 6 in deep at most. In well-draining soil it soaks down, with at least 5 ft to high groundwater. Once full, typically, more water stays in the gutter. A raised edge 4 in high marks the drop beside the sidewalk. Depth of channel, soil and stone are typical.', [1, 2]),
    entry('slow', 'In soil that drains slowly, the bioswale gets improved soil or an underdrain, a pipe that carries filtered water away; both are drawn. Street water comes in through curb cuts 18 in wide, here 10 ft apart, and runs gently downhill at 1 to 2%. The flat bottom is 4 ft wide, the sides slope 4:1, and water stands 6 in deep at most. Once full, typically, more water stays in the gutter. A raised edge 4 in high marks the drop beside the sidewalk. Depth of channel, soil, stone and the pipe size are typical.', [1, 2]),
  ],
}

export default data
