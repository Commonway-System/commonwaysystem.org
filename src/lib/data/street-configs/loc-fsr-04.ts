import type { Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'
import { arterialSide, drivableEdge } from './art-def-01'

// Frontage / Service Road, LOC-FSR-04. The frontage road is on the left, the
// main road on the right.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline: TxDOT collector values: sidewalk 6 in a 15 ft border, so 9 ft of
//     planting [11]; 10 ft parking [12]; 11 ft one-way lane [11]. Caltrans' 26 ft
//     outer separation, lane edge to lane edge [13]: 19 ft planted plus the main
//     road's 7 ft painted bike lane. The main road is Default Arterial's Florida
//     baseline [16] [17] [18]: 10 ft lanes, 15.5 ft median, 7 ft painted bike
//     lane, 6 ft planting, 6 ft sidewalk.
//   NACTO (no whole frontage road, so built from its element pages): from the
//     baseline, 10 ft lane [14], 8 ft parking [14], slowing features [2], and on
//     the main road Default Arterial's NACTO changes: protected lanes and an
//     8 ft sidewalk beside them [15] [22].
//   Complete Streets (a city guide): Raleigh's Multi-Way Boulevard with parallel
//     parking [19]: 10 / 6 / 8.5 / 11 / 11 / 11 + 11 / 17, then the other main
//     road lanes and Raleigh's 6 ft planting and 10 ft sidewalk. Raleigh's second
//     side road is left out.
//   Commonway System (docs/decisions.md): one-way for cars; 14 ft kept clear for
//     fire trucks, which may include a median they can drive onto [3], so the
//     10 ft lane plus a 4 ft drivable edge. The 6 ft planted strip and
//     the 4 ft edge together make San Francisco's preferred 10 ft side median
//     (6 ft of planting, 4 ft walkable) [3]. Speed humps every 210 ft. The sidewalk follows the
//     Arterial rule, 8 ft in an Urban place; the 6 ft strip is Default Local's. The 7 ft parking lane is typical.
//   Dutch: the parallel road at Maarsbergen on the N226 [20]: sidewalk 4.9,
//     parallel road 16.4, main road 23. The verge with trees is "variable" there;
//     9.8 ft is Utrecht's least for a strip with trees [21].
// Not sourced, drawn as typical: the driveway's and humps' places, tree and
// light spacing.

const trees = [{ type: 'tree' as const, spacing: 30 }, { type: 'street-light' as const, spacing: 60, start: 15 }]
const medianTrees = [{ type: 'tree' as const, spacing: 30, start: 15 }]
const driveway: StreetFeature = { id: 'dw', type: 'driveway', at: 140, length: 12, side: 'left' }
const humps: StreetFeature[] = [35, 245].map((at, k) => ({ id: `hu-${k}`, type: 'speed-hump', at, across: ['ln-f'], elementId: 'ELM-VSC-06' }))
const sections = [
  { id: 'midblock', label: 'Midblock', at: 80 },
  { id: 'driveway', label: 'At a driveway', at: 140 },
]
const street = (segments: Segment[], features: StreetFeature[] = [driveway]): StreetConfig => ({
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments,
  features,
  sections,
})
const rightOfWay = (c: StreetConfig) => `Right of way for both: ${Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10} ft.`

const walk = (width: number, strip: number): Segment[] => [
  { id: 'sw-f', type: 'sidewalk', width },
  { id: 'fs-f', type: 'furnishing', width: strip, items: trees },
]
const sideLane = (width: number): Segment => ({ id: 'ln-f', type: 'travel-lane', width, direction: 'inbound', label: 'Frontage road lane', shortLabel: 'Frontage' })
const mainLane = (id: 'ln-l' | 'ln-r', width: number): Segment => ({ id, type: 'travel-lane', width, direction: id === 'ln-l' ? 'inbound' : 'outbound', label: 'Main road lane', shortLabel: 'Main road' })
const separation = (width: number): Segment => ({ id: 'sp-f', type: 'median', width, label: 'Planted separation', shortLabel: 'Planting', items: medianTrees })
const median = (width: number): Segment => ({ id: 'md', type: 'median', width, label: 'Raised median', shortLabel: 'Median', items: medianTrees })

// The main road's painted bike lanes (Florida) or protected ones (NACTO).
const painted = (s: 'l' | 'r'): Segment[] => {
  const strips: Segment[] = [
    { id: `bk-${s}`, type: 'bike-lane', width: 5, direction: s === 'l' ? 'inbound' : 'outbound', surface: 'asphalt', label: 'Painted bike lane', shortLabel: 'Bike lane' },
    { id: `bf-${s}`, type: 'buffer', width: 2, label: 'Painted buffer', shortLabel: 'Buffer' },
  ]
  return s === 'l' ? strips : strips.reverse()
}
const guarded = (s: 'l' | 'r'): Segment[] => {
  const strips: Segment[] = [
    { id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: s === 'l' ? 'inbound' : 'outbound' },
    { id: `bf-${s}`, type: 'buffer', width: 3, items: [{ type: 'barrier' }] },
  ]
  return s === 'l' ? strips : strips.reverse()
}
const farSide = (width: number): Segment[] => [
  { id: 'fs-r', type: 'furnishing', width: 6, items: trees },
  { id: 'sw-r', type: 'sidewalk', width },
]

const baseline = street([
  ...walk(6, 9),
  { id: 'pk-f', type: 'parking', width: 10 },
  sideLane(11),
  separation(19),
  ...painted('l'),
  mainLane('ln-l', 10),
  median(15.5),
  mainLane('ln-r', 10),
  ...painted('r'),
  ...farSide(6),
])
const nacto = street([
  ...walk(6, 9),
  { id: 'pk-f', type: 'parking', width: 8 },
  sideLane(10),
  separation(16),
  ...guarded('l'),
  mainLane('ln-l', 10),
  median(15.5),
  mainLane('ln-r', 10),
  ...guarded('r'),
  ...farSide(8),
], [driveway, ...humps])

const raleighTree = [{ type: 'tree' as const, spacing: 40 }]
const raleigh = street([
  { id: 'sw-f', type: 'sidewalk', width: 10 },
  { id: 'fs-f', type: 'furnishing', width: 6, items: raleighTree },
  { id: 'pk-f', type: 'parking', width: 8.5 },
  sideLane(11),
  { ...separation(11), label: 'Side median', shortLabel: 'Median', items: raleighTree },
  mainLane('ln-l', 11),
  { ...mainLane('ln-l', 11), id: 'lx-l' },
  { ...median(17), items: raleighTree },
  { ...mainLane('ln-r', 11), id: 'lx-r' },
  mainLane('ln-r', 11),
  { id: 'fs-r', type: 'furnishing', width: 6, items: raleighTree },
  { id: 'sw-r', type: 'sidewalk', width: 10 },
])

const commonway = street([
  ...walk(8, 6),
  { id: 'pk-f', type: 'parking', width: 7 },
  { ...sideLane(10), marking: 'sharrow' },
  { id: 'dr-f', type: 'buffer', width: 4, level: 'sidewalk', surface: 'pavers', label: 'Drivable edge', shortLabel: 'Edge' },
  separation(6),
  mainLane('ln-l', 10),
  drivableEdge('de-l', 10),
  median(10),
  drivableEdge('de-r', 10),
  mainLane('ln-r', 10),
  ...arterialSide('r'),
], [{ ...driveway, noParking: 5, clearView: 10 }, ...humps])

const dutch: StreetConfig = {
  kind: 'street',
  frontage: { left: 'buildings', right: 'field' },
  segments: [
    { id: 'sw-f', type: 'sidewalk', width: 4.9 },
    { id: 'ln-f', type: 'travel-lane', width: 16.4, direction: 'both', surface: 'brick', marking: 'none', label: 'Parallel road, two-way', shortLabel: 'Parallel road' },
    { id: 'sp-f', type: 'median', width: 9.8, label: 'Grass verge with trees', shortLabel: 'Verge', items: medianTrees },
    { id: 'ln-l', type: 'travel-lane', width: 11.5, direction: 'inbound', marking: 'none', label: 'Main road lane', shortLabel: 'Main road' },
    { id: 'ln-r', type: 'travel-lane', width: 11.5, direction: 'outbound', marking: 'none', label: 'Main road lane', shortLabel: 'Main road' },
  ],
}

const data: ViewerData = {
  id: 'LOC-FSR-04',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A frontage road as state manuals allow, beside a main road. From the buildings: a 6 ft sidewalk, a 9 ft planted strip, 10 ft parking and one 11 ft one-way lane, Texas collector values for 25 to 30 mph. California asks for 26 ft between that lane and the main road's lanes: 19 ft planted, plus a 7 ft painted bike lane. The main road, on Florida's figures at 35 mph, has one 10 ft lane each way, a 15.5 ft raised median, then a 7 ft painted bike lane, a 6 ft planted strip and a 6 ft sidewalk. ${rightOfWay(baseline)}`,
      cite: [11, 12, 13, 16, 17, 18],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `No whole NACTO frontage road was found, so this starts from the baseline and applies NACTO's parts. From the buildings: a 6 ft sidewalk, a 9 ft planted strip, parking narrowed to 8 ft and a 10 ft one-way lane with speed humps. Then a 16 ft planted separation, a 7 ft protected bike lane and 3 ft buffer, and the main road: a 10 ft lane each way around a 15.5 ft raised median. Its far side has a buffer, a protected bike lane, a 6 ft planted strip and an 8 ft sidewalk. The separation and median widths are not NACTO's. ${rightOfWay(nacto)}`,
      cite: [2, 14, 15, 22],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Raleigh's Multi-Way Boulevard with parallel parking, a side lane built into one street. From the buildings: a 10 ft sidewalk, a 6 ft planted strip, 8.5 ft parking, an 11 ft one-way lane and an 11 ft planted side median. The main road has two 11 ft lanes each way around a 17 ft median, then a 6 ft planted strip and a 10 ft sidewalk. Raleigh's matching second side road is left out. No bike lane, speed or crossing is given. ${rightOfWay(raleigh)}`,
      cite: [19],
      config: raleigh,
    },
    {
      id: 'commonway',
      description: `A calm 20 mph frontage road beside a main road, with one 10 ft lane one way, matching the traffic beside it. Bikes may ride both ways; signs for riding against the cars are not drawn. From the buildings: an 8 ft sidewalk, the Arterial's width in an Urban place, a 6 ft planted strip, 7 ft parking (typical), the lane, a 4 ft edge fire trucks can drive onto (14 ft clear), and a 6 ft planted strip. The edge and strip together make the 10 ft San Francisco prefers. Speed humps sit 210 ft apart. The main road at 35 mph has one 10 ft lane each way with its own 4 ft drivable edge, a 10 ft median, and on its far side a planted strip, raised bike lane and sidewalk. ${rightOfWay(commonway)}`,
      cite: [3],
      config: commonway,
    },
    {
      id: 'dutch',
      description: `A parallel road beside a provincial road at Maarsbergen in the Netherlands (N226), from a 2024 construction drawing. Unlike this pattern, it is two-way. From the buildings: a 4.9 ft (1.50 m) sidewalk, a 16.4 ft (5.00 m) brick road shared both ways, a grass verge with trees and the 23 ft (7.00 m) main road, drawn as two halves. The verge's width varies in the drawing; 9.8 ft (3.00 m), Utrecht's least for a strip with trees, is drawn. No crossing or parking is shown. ${rightOfWay(dutch)}`,
      cite: [20, 21],
      config: dutch,
    },
  ],
}

export default data
