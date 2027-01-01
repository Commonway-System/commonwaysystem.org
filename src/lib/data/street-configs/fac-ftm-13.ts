import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import { transitTop } from '$lib/viewer/site/transit'
import { upDown } from '$lib/viewer/site/plan'
import type { Box, P, SiteArea, SiteConfig, SiteFigure, SiteThing } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Ferry Terminal, FAC-FTM-13. Citation numbers are this page's own References.
//
// Sourced or decided, all from the page: a hinged gangway to a floating
//   landing, steeper as the water drops [1], held to 1:12 (proposed federal
//   guideline [3]; through the whole tide range where space allows is the
//   Commonway System's own position); a 12 ft wide walkway and a 5 ft bike lane
//   through the car area (Washington State Ferries [2] [5]); walkers away from
//   car lanes [6]; cars held off the street; a covered place to wait, a bus
//   stop and secure bike parking close by.
// TYPICAL, not sourced: the tide (4 ft between high and low), the length of the
//   gangways, the boats, the buildings, the street, how many cars fit, and the
//   whole typical version. The 7 ft bike lanes in the street are decided.

type Tide = 'high' | 'low'
const SHORE = 34
/** The pier is z 0; the landing floats 3 ft over the water. */
const DECK = { high: -2, low: -6 } as const
const FLOAT = 28
const BOAT = 50

const side = (good: boolean, tide: Tide): CutawayConfig => {
  const long = good ? 72 : 30
  const z = DECK[tide]
  const x = SHORE + long - 6
  return {
    kind: 'cutaway',
    kit: transitSide,
    ground: [{ id: 'pier', type: 'walk', width: SHORE, z: 0, label: 'Waterfront', shortLabel: 'Shore' }, { id: 'wt', type: 'water', width: 150, z: z - 3, deep: z + 15, label: 'Water' }],
    levels: [{ id: 'fl', kind: 'float', x, z, thick: 5, ground: [{ id: 'dk', type: 'floor', width: FLOAT, z: 0, label: 'Floating landing', shortLabel: 'Landing' }] }],
    links: [{ id: 'gw', kind: 'gangway', from: { on: 'pier', x: SHORE - 0.5 }, to: { on: 'fl/dk', x: SHORE + long - 0.5 }, label: 'Gangway' }],
    slopes: [{ id: 'gs', on: 'gw', label: 'Gangway slope', rank: 1 }],
    things: [
      { id: 'fy', type: 'ferry', x: x + FLOAT + 0.5 + BOAT / 2, on: 'wt', length: BOAT, floor: 3, facing: 'right', label: 'Walk and bike ferry' },
      ...good ? [{ id: 'cv', type: 'canopy' as const, x: 15, on: 'pier', size: 18, label: 'Covered waiting' }, { id: 'bn', type: 'bench' as const, x: 11, on: 'pier' }] : [],
    ],
    people: good
      ? [
          { who: 'adult-child', x: 16, on: 'pier' },
          { who: 'walker', x: 27, on: 'pier', facing: 'right' },
          { who: 'wheelchair', x: x + 13, on: 'fl/dk', facing: 'right' },
          { who: 'stroller', x: x + 22, on: 'fl/dk' },
        ]
      : [{ who: 'wheelchair', x: 27, on: 'pier', facing: 'right' }, { who: 'walker', x: 16, on: 'pier', facing: 'right' }, { who: 'walker-dress', x: x + 18, on: 'fl/dk', facing: 'right' }],
    top: 26,
  }
}

const street: Segment[] = [
  { id: 'sw-l', type: 'sidewalk', width: 8 },
  { id: 'bk-l', type: 'protected-bike-lane', width: 7, level: 'intermediate', direction: 'inbound' },
  { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound' },
  { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound' },
  { id: 'bk-r', type: 'protected-bike-lane', width: 7, level: 'intermediate', direction: 'outbound' },
  { id: 'sw-r', type: 'sidewalk', width: 8 },
]
const area = (id: string, type: SiteArea['type'], box: Box, more: Partial<SiteArea> = {}): SiteArea => ({ id, type, box, ...more })
const SEA = 190
const CAR_Y = 168
const H = 222

const plan = (good: boolean, tide: Tide): SiteConfig => {
  const long = good ? 72 : 30
  const fx = SEA + long - 6
  return {
    kind: 'site',
    kit: transitTop,
    size: [400, H],
    streets: [{ id: 'st', along: 'y', at: 0, segments: upDown(street), name: 'Town street', cast: 'none', features: [{ id: 'dw', type: 'driveway', side: 'right', at: 185, length: 24 }] }],
    areas: [
      area('sea', 'water', [SEA, 0, 400 - SEA, H]),
      area('path', 'plaza', [50, 38, 140, 18]),
      area('gw', 'gangway', [SEA, 41, long, 12], { facing: 'right', drop: -DECK[tide], label: 'Gangway', rank: 1 }),
      area('fl', 'deck', [fx, 29, FLOAT, 36], { open: ['left', 'right'], label: 'Floating landing', rank: 3 }),
      area('hall', 'building', good ? [96, 60, 62, 34] : [96, 4, 62, 30], { label: good ? 'Waiting hall' : 'Ticket office', rank: 2, doors: [{ at: good ? [127, 60] : [127, 34], width: 8 }] }),
      area('ramp', 'paving', [SEA, CAR_Y - 17, 24, 34], { label: 'Car ramp', rank: 2 }),
      ...good
        ? [
            area('cv', 'canopy', [100, 42, 54, 18], { label: 'Covered waiting', rank: 2 }),
            area('bk', 'room', [56, 62, 32, 22], { label: 'Secure bike parking', rank: 2, doors: [{ at: [72, 62], width: 6 }] }),
            area('lot', 'paving', [50, 151, 140, 66], { label: 'Cars wait here, off the street', rank: 1 }),
            area('bl', 'paving', [50, 143, 164, 6]),
            area('bm', 'conflict', [51, 143.5, 160, 5], { facing: 'right', label: 'Bike lane to the boat', rank: 1 }),
            area('wk', 'walk', [172, 56, 12, 74]),
            area('wk2', 'walk', [172, 128, 46, 12], { label: 'Separate walkway', rank: 1 }),
          ]
        : [area('lot', 'paving', [50, 151, 140, 46], { label: 'Small car area', rank: 2 }), area('park', 'paving', [50, 62, 140, 66], { label: 'Parking', rank: 3 }), area('pd', 'paving', [150, 128, 24, 23])],
    ],
    rows: good
      ? [58, 79, 100, 121, 142].map((x, i) => ({ id: `q${i}`, type: 'parking' as const, at: [x, 153] as P, count: 6, pitch: 10, depth: 20, facing: 'right' as const, full: i > 2 ? 1 : i > 1 ? 0.6 : 0 }))
      : [{ id: 'q0', type: 'parking', at: [128, 153], count: 4, pitch: 10, depth: 20, facing: 'right', full: 1 }, { id: 'q1', type: 'parking', at: [149, 153], count: 4, pitch: 10, depth: 20, facing: 'right', full: 1 }, { id: 'p0', type: 'parking', at: [56, 64], count: 13, facing: 'up', full: 0.7 }],
    things: [
      { id: 'fy', type: 'ferry', at: [fx + FLOAT + 0.5 + BOAT / 2, 47], size: BOAT, facing: 'right', label: 'Walk and bike ferry', rank: 1 },
      { id: 'cf', type: 'car-ferry', at: [300, CAR_Y], size: 172, facing: 'right', label: 'Car ferry', rank: 1 },
      { id: 'pl', type: 'bollard', at: [[fx + 2, 27], [fx + FLOAT - 2, 27], [fx + 2, 67], [fx + FLOAT - 2, 67]] },
      ...(good
        ? [
            { id: 'sh', type: 'shelter', at: [46.5, 30], facing: 'left', size: 14, label: 'Bus stop', rank: 1 },
            { id: 'tr', type: 'tree', at: [[66, 20], [96, 18], [126, 20], [158, 18], [74, 112], [104, 114], [134, 112]], size: 20 },
          ]
        : [{ id: 'tr', type: 'tree', at: [[68, 18], [176, 18]], size: 20 }]) as SiteThing[],
    ],
    figures: [
      ...(good
        ? [
            { who: 'bus', at: [30, 30], turn: 180 },
            { who: 'walker', at: [70, 47], turn: -90 },
            { who: 'wheelchair', at: [228, 47], turn: -90 },
            { who: 'adult-child', at: [128, 50] },
            { who: 'stroller', at: [fx + 14, 42], turn: -90 },
            { who: 'walker-dress', at: [178, 98] },
            { who: 'cane', at: [200, 134], turn: -90 },
            { who: 'cyclist', at: [150, 146], turn: -90 },
            { who: 'sedan', at: [20, 110] },
          ]
        : [
            ...[12, 34, 56, 78, 100, 122, 144, 166].map(y => ({ who: 'sedan' as const, at: [20, y] as P })),
            { who: 'sedan', at: [30, 90], turn: 180 },
            { who: 'walker', at: [204, 155], turn: -90 },
            { who: 'wheelchair', at: [180, 156], turn: -90 },
            { who: 'walker-dress', at: [fx + 14, 47], turn: -90 },
            { who: 'walker', at: [80, 47], turn: -90 },
          ]) as SiteFigure[],
    ],
    spans: [
      { id: 'gl', from: [SEA, 36], to: [SEA + long, 36], label: 'Gangway length', rank: 1 },
      ...good ? [{ id: 'ww', from: [194, 128] as P, to: [194, 140] as P, label: 'Walkway', rank: 2 as const }] : [],
    ],
  }
}

const COMMON = {
  high: 'It is high tide, so the gangway is almost level.',
  low: 'It is low tide. The landing has dropped 4 ft with the water, and the gangway is at its steepest, 1 ft down in 12 ft.',
}
const good = (t: Tide) => `A ferry terminal beside a town street, with two boats. A gangway 72 ft long leads from the waterfront down to a floating landing, where people board a walk and bike ferry. ${COMMON[t]} The landing is level with the boat, so a wheelchair rolls on. People wait under a roof, close to a bus stop and secure bike parking. The car ferry has its own ramp. Cars wait in lanes off the street. Bikes ride in a 5 ft lane past the cars, and people on foot have their own 12 ft walkway to the boat. They board first. The boats, the 4 ft tide and the layout are typical, not rules.`
const poor = (t: Tide) => `A typical ferry terminal, not a standard. A short gangway, 30 ft long, leads down to a floating landing and a walk and bike ferry. ${t === 'high' ? 'It is high tide, so the slope is gentle for now, but it gets far too steep as the water drops.' : 'It is low tide. The landing has dropped 4 ft with the water, and the gangway falls 1 ft in every 5 ft, far too steep for a wheelchair.'} There is no roof to wait under and no bus stop. Parked cars fill the space by the water. At the car ferry, people on foot share the ramp with the cars. There is room for only a few cars, so the rest wait in a line along the town street.`

const data: ViewerData = {
  id: 'FAC-FTM-13',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
  ],
  facets: [{ id: 'tide', label: 'Water level', default: 'low', options: [{ id: 'high', label: 'High tide' }, { id: 'low', label: 'Low tide' }] }],
  configs: (['high', 'low'] as const).flatMap(t => [
    { id: 'baseline' as const, label: 'Typical terminal', shortLabel: 'Typical', when: { tide: t }, description: poor(t), cutaway: side(false, t), config: plan(false, t) },
    { id: 'commonway' as const, when: { tide: t }, description: good(t), cite: [2, 3, 5], cutaway: side(true, t), config: plan(true, t) },
  ]),
}

export default data
