import type { CutawayConfig, Structure } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteRow, SiteStreet } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Parking Garage / Structure, FAC-PGS-05. Citation numbers are this page's
// References.
//
// Sourced or decided:
//   shops, homes, offices or civic space along the sidewalk on the ground floor
//   [2] (docs/decisions.md); flat floors as advice, 15 ft at the ground and
//   10 ft above, one Houston project [3]; accessible spaces counted as in a
//   surface lot, with vans 98 in of headroom [4]; a flat sidewalk across the
//   exit (docs/decisions.md, driveways). The street is Main Street
//   (loc-mst-05): 10 ft lanes, 6 ft planted strips, 10 ft sidewalks, 2 ft by
//   the buildings. Spaces are 9 by 18 ft with 24 ft aisles, as on FAC-SPL-04.
// TYPICAL, not sourced: the building's size, how many spaces fit, the shop
//   depth, the 11 ft ground floor and 5% slope of "Garage to the sidewalk", and
//   where the stairs, elevator, bike room and ramp sit.

const street = (): SiteStreet => ({
  id: 'st',
  along: 'x',
  at: 104,
  features: [{ id: 'exit', type: 'driveway', at: 134, length: 24, side: 'left', label: 'Exit across a flat sidewalk' }],
  segments: [
    { id: 'fz-l', type: 'frontage-zone', width: 2 },
    { id: 'sw-l', type: 'sidewalk', width: 10 },
    { id: 'fs-l', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
    { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound' },
    { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound' },
    { id: 'fs-r', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
    { id: 'sw-r', type: 'sidewalk', width: 10 },
    { id: 'fz-r', type: 'frontage-zone', width: 2 },
  ] satisfies Segment[],
})

type B = [number, number, number, number]
const area = (id: string, type: SiteArea['type'], box: B, more: Partial<SiteArea> = {}): SiteArea => ({ id, type, box, ...more })
const park = (id: string, x: number, y: number, count: number, facing: 'up' | 'down'): SiteRow => ({ id, type: 'parking', at: [x, y], count, facing, label: 'Parking', full: 0.7 })
// The garage's outer walls, seen from above.
const walls: SiteArea[] = [
  area('wall-back', 'building', [2, 0, 146, 2]),
  area('wall-l', 'building', [0, 0, 2, 104]),
  area('wall-r', 'building', [148, 0, 2, 104]),
  area('floor', 'paving', [2, 2, 146, 102]),
]
const ramp = area('ramp', 'marked', [124, 4, 22, 36], { label: 'Ramp up', rank: 3 })

const planShops: SiteConfig = {
  kind: 'site',
  size: [150, 160],
  streets: [street()],
  areas: [
    ...walls,
    ramp,
    area('hall', 'walk', [2, 62, 119, 12], { label: 'Walkway', rank: 3 }),
    area('bike', 'room', [4, 74, 24, 30], { label: 'Bike room', rank: 1, doors: [{ at: [16, 104], width: 6 }] }),
    area('shops', 'room', [30, 74, 66, 30], { label: 'Shops', rank: 1, doors: [{ at: [46, 104], width: 6 }, { at: [80, 104], width: 6 }] }),
    area('core', 'room', [98, 74, 22, 30], { label: 'Stairs and elevator', rank: 1, doors: [{ at: [109, 104], width: 6 }, { at: [109, 74], width: 8 }] }),
  ],
  rows: [
    park('a', 4, 2, 13, 'up'),
    park('b', 4, 44, 8, 'down'),
    { id: 'acc', type: 'accessible', at: [78, 44], count: 1, facing: 'down', label: 'Accessible spaces', rank: 1, full: [] },
    { id: 'van', type: 'accessible', at: [91, 44], count: 1, pitch: 11, facing: 'down', label: 'Accessible spaces', rank: 1, full: [] },
    { id: 'bikes', type: 'two-tier', at: [7, 78], count: 12, facing: 'up' },
  ],
  figures: [
    { who: 'walker', at: [52, 90] },
    { who: 'adult-child', at: [66, 112], turn: 90 },
    { who: 'walker', at: [109, 68] },
    { who: 'sedan', at: [134, 62] },
  ],
}

const planOpen: SiteConfig = {
  kind: 'site',
  size: [150, 160],
  streets: [street()],
  areas: [
    ...walls,
    ramp,
    area('core', 'room', [110, 88, 12, 16], { label: 'Stairs and elevator', rank: 1, doors: [{ at: [116, 88], width: 6 }] }),
  ],
  rows: [
    park('a', 4, 2, 13, 'up'),
    park('b', 4, 44, 13, 'up'),
    park('c', 4, 86, 8, 'down'),
    { id: 'acc', type: 'accessible', at: [78, 86], count: 1, facing: 'down', label: 'Accessible spaces', rank: 1, full: [] },
    { id: 'van', type: 'accessible', at: [91, 86], count: 1, pitch: 11, facing: 'down', label: 'Accessible spaces', rank: 1 },
  ],
  figures: [{ who: 'walker', at: [40, 112], turn: 90 }, { who: 'sedan', at: [134, 62] }],
}

const side = (shops: boolean): CutawayConfig => {
  const slope = shops ? undefined : 5
  const floors: Structure['floors'] = [
    { id: 'g0', height: shops ? 15 : 11, use: 'parking', slope, label: 'Parking' },
    { id: 'p1', height: 10, use: 'parking', slope, label: shops ? 'Flat floors' : 'Sloped floors' },
    { id: 'p2', height: 10, use: 'parking', slope },
    { id: 'p3', height: 10, use: 'parking', slope },
  ]
  return {
    kind: 'cutaway',
    ground: [
      { id: 'ln', type: 'road', width: 10, z: 0, label: 'Street' },
      { id: 'fs', type: 'planting', width: 6, z: 0.5, label: 'Planting', shortLabel: 'Trees' },
      { id: 'sw', type: 'walk', width: 12, z: 0.5, label: 'Sidewalk' },
      { id: 'gf', type: 'floor', width: 104, z: 0.5, label: 'Garage' },
    ],
    structures: [{
      id: 'g',
      x: 28,
      width: 104,
      floors,
      liners: shops ? [{ id: 'sh', floor: 'g0', side: 'left', width: 30, use: 'shop', label: 'Shops' }] : [],
      walls: { left: shops ? 'glass' : 'open', right: 'open' },
      roof: 'none',
    }],
    things: [
      { id: 'car', type: 'car', x: 5, on: 'ln' },
      { id: 'tree', type: 'tree', x: 13, on: 'fs', size: 20 },
    ],
    people: [{ who: 'walker', x: 22, on: 'sw' }, { who: 'wheelchair', x: 26, on: 'sw' }],
    heights: shops
      ? [
          { id: 'gh', x: 118, from: 0.5, to: 15.5, label: 'Ground floor', rank: 1 },
          { id: 'uh', x: 118, from: 15.5, to: 25.5, label: 'Upper floor' },
        ]
      : [
          { id: 'gh', x: 29, from: 0.5, to: 11.5, label: 'Ground floor', rank: 1 },
        ],
  }
}

const data: ViewerData = {
  id: 'FAC-PGS-05',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Garage to the sidewalk',
      description: 'A typical garage, not a standard. Cars park on the ground floor right against the sidewalk, behind an open wall. People walking pass bumpers, headlights and concrete, with no shop or home facing them. The floors slope, which carries off water from rain and snow but makes the building hard to use for anything else. Three more levels of parking rise above the ground floor, and the top one is open to the sky. Cars leave across the sidewalk. The ground floor height, the slope, the building size and the places of the ramp and stairs are typical figures for the drawing.',
      cite: [3],
      config: planOpen,
      cutaway: side(false),
    },
    {
      id: 'commonway',
      description: 'Shops line the sidewalk, with parking behind them and on three levels above. Stairs, an elevator and a bike room open to the street. Cars leave by one exit, across a flat sidewalk. The floors are flat, the ground floor is 15 ft high and the floors above are 10 ft, taken from one Houston project. That keeps homes or offices possible later. Flat floors are advice, not a requirement: they cost more and drain worse than sloped ones. Two accessible spaces, one of them for vans, sit near the elevator, reached by a walkway. The building size, shop depth, number of spaces and where things sit are typical.',
      cite: [2, 3, 4],
      config: planShops,
      cutaway: side(true),
    },
  ],
}

export default data
