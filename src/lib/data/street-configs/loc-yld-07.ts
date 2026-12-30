import type { CurbBay, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Yield Street, LOC-YLD-07.
// Citation numbers are this page's own References. Widths:
//   Baseline: Oregon [2, p. 17], one whole drawing: sidewalk 6, planting 7,
//     parking 7, queuing lane 14, 7, 7, 6.
//   NACTO: Oregon's strips, with the roadway at 26 ft, the middle of NACTO's 24
//     to 28 [1]. NACTO's strip widths could not be read.
//   Complete Streets: a CITY GUIDE, Seattle [4]: 6, 6 (of 6 to 8), 7, 11, 7, 6, 6.
//   Commonway System: 26 ft, 7 + 12 + 7; gaps with 20 ft clear at least every
//     300 ft (docs/decisions.md, 2026-12-29). The gap is drawn 40 ft long,
//     borrowed from Queensland [16] and IPWEAQ [17]. Lights about every 60 ft,
//     Seattle's lighting guide's spacing (drawn, not stated). 6 ft sidewalks and planting are Default Local's.
//   Dutch: the closest match, Utrecht's standard residential street, parking on
//     one side [14]: sidewalk 2.70 m, parking 2.00, shared roadway 3.50 (its
//     narrowest of 3.50 to 5.00), grass verge 2.00. Hedges on private land are
//     not drawn.
// Drawn as typical: where cars park, and tree spacing.
//
// The bays only place the parked cars. The street has no lane or stall markings,
// so the parking lanes are marking 'none', which leaves out every painted line.
// 20 ft clear needs both curbs open at once: 12 + 7 is only 19 ft.

type Side = 'l' | 'r'
const cars = (...spans: [number, number][]): CurbBay[] => spans.map(([a, b]) => ({ use: 'parking', at: (a + b) / 2, length: b - a }))

/** Staggered, with both curbs open for 40 ft, from 94 to 134 ft. */
const STAGGERED = { l: cars([14, 80], [134, 200]), r: cars([28, 94], [172, 238]) }
/** Mostly full, as on a street where nothing keeps gaps open. */
const FULL = { l: cars([4, 114], [130, 240]), r: cars([4, 92], [108, 240]) }

const verge = (s: Side, planting: number, lights = false): Segment[] => [
  { id: `sw-${s}`, type: 'sidewalk', width: 6 },
  {
    id: `fs-${s}`,
    type: 'furnishing',
    width: planting,
    items: [
      { type: 'tree', spacing: 30, start: s === 'l' ? 0 : 15 },
      ...(lights ? [{ type: 'street-light' as const, spacing: 60, start: s === 'l' ? 10 : 40 }] : []),
    ],
  },
]

const parked = (s: Side, bays: CurbBay[], width = 7): Segment => ({ id: `pk-${s}`, type: 'parking', width, marking: 'none', betweenBays: 'street', bays, label: 'Parked cars' })
const oneLane = (width: number): Segment => ({ id: 'ln', type: 'travel-lane', width, direction: 'both', marking: 'none', label: 'One shared lane', shortLabel: 'Shared' })

const config = (segments: Segment[], gap: boolean): StreetConfig => ({
  kind: 'street',
  frontage: { left: 'lawn', right: 'lawn' },
  segments,
  length: 244,
  sections: [
    { id: 'parked', label: 'Beside parked cars', at: 60 },
    ...(gap ? [{ id: 'gap', label: 'At a passing gap', at: 114 }] : []),
  ],
})

function street(planting: number, lane: number, bays: Record<Side, CurbBay[]>, gap: boolean, lights = false): StreetConfig {
  return config([...verge('l', planting, lights), parked('l', bays.l), oneLane(lane), parked('r', bays.r), ...verge('r', planting, lights).reverse()], gap)
}

const data: ViewerData = {
  id: 'LOC-YLD-07',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'baseline',
      description: 'Oregon\'s guide for a street with parking on both sides. From one side: a 6 ft sidewalk, a 7 ft planted strip, a 7 ft parking lane, one 14 ft lane shared by both directions, a 7 ft parking lane, a 7 ft planted strip and a 6 ft sidewalk. The curbs are drawn mostly full, to show what happens where nothing keeps gaps open. Oregon says a lane this wide works only with frequent places to pull over. No center line. Right of way: 54 ft.',
      cite: [2],
      config: street(7, 14, FULL, false),
    },
    {
      id: 'nacto',
      description: 'Oregon\'s street with the roadway NACTO describes. From one side: a 6 ft sidewalk, a 7 ft planted strip, a 7 ft parking lane, one shared 12 ft lane, a 7 ft parking lane, a 7 ft planted strip and a 6 ft sidewalk. NACTO gives 24 to 28 ft curb to curb with parking on both sides, and 26 ft, the middle, is drawn. Parking is staggered and about half full, as NACTO recommends. It gives no spacing for passing gaps. Sidewalk and planting widths are Oregon\'s. Right of way: 52 ft.',
      cite: [1, 2],
      config: street(7, 12, STAGGERED, true),
    },
    {
      id: 'complete-streets',
      label: 'Complete Streets (city guide: Seattle)',
      shortLabel: 'Complete Streets',
      description: 'A city guide, not the Complete Streets coalition\'s. From one side, Seattle\'s neighborhood yield street: a 6 ft sidewalk, a 6 ft planted strip (Seattle allows 6 to 8), a 7 ft parking lane, one shared 11 ft lane, a 7 ft parking lane, a 6 ft planted strip and a 6 ft sidewalk. That is 25 ft curb to curb. Its page gives no spacing for passing gaps, so the parked cars are drawn staggered. Right of way: 49 ft.',
      cite: [4],
      config: street(6, 11, STAGGERED, true),
    },
    {
      id: 'commonway',
      description: 'A quiet street for up to 1,000 vehicles a day. From one side: a 6 ft sidewalk, a 6 ft planted strip with trees and lights, parked cars in 7 ft, one shared 12 ft lane, parked cars in 7 ft, then the same strip and sidewalk. Parking is staggered and no more than 60% full. Both curbs open together for about 40 ft, a planned passing gap with at least 20 ft clear, at least every 300 ft. The gap length is borrowed from Australian guides. No painted lines. Right of way: 50 ft.',
      cite: [1, 2, 16, 17],
      config: street(6, 12, STAGGERED, true, true),
    },
    {
      id: 'dutch',
      description: 'No Dutch street with parking on both sides and one shared lane was found. This is the closest: Utrecht\'s standard residential street, with parking on one side only. From one side: an 8.9 ft (2.70 m) sidewalk, 6.6 ft (2.00 m) of parallel parking, an 11.5 ft (3.50 m) shared roadway and a 6.6 ft (2.00 m) grass verge, with hedges on private land (not drawn). There is no center line, the limit is 19 mph (30 km/h), and the verge side has no sidewalk. Right of way: 33.6 ft.',
      cite: [14],
      config: config(
        [
          { id: 'sw-l', type: 'sidewalk', width: 8.9 },
          parked('l', STAGGERED.l, 6.6),
          oneLane(11.5),
          { id: 'fs-r', type: 'furnishing', width: 6.6, label: 'Grass verge', shortLabel: 'Verge' },
        ],
        false,
      ),
    },
  ],
}

export default data
