import type { Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'
import { drivableEdge } from './art-def-01'

// Boulevard, ART-BLV-02. Citation numbers are this page's own References.
// Widths, by rung:
//   Commonway System (docs/decisions.md, redrawn 2026-12-29 and -30): one 10 ft
//     through lane each way at 35 mph, 4 ft drivable edges beside the center
//     median (14 ft clear [3]), 7 ft bike lanes. [3] San Francisco: side medians
//     preferably 10 ft, over 100 ft between property lines, 14 ft clear beside
//     parked cars. [2] parking lanes 6 or 7 ft. The 8 ft sidewalk, 3 ft strip
//     beside the bike lane, 10 ft center median and tree spacing are drawn sizes.
//   Baseline, stitched, since no state boulevard section was found: Florida's
//     6 ft sidewalk [17], 10 ft lanes and 15.5 ft median [9]; TxDOT's 15 ft
//     border (so 9 ft of planting) and 11 ft lane [19], 10 ft parking [20];
//     Caltrans's 26 ft separation for frontage roads [18]. Two through lanes
//     each way is the drawing's choice.
//   NACTO: the baseline through lanes and median, with New York City's Queens
//     Boulevard capital design for the edges [21]: parking 9 to 10 (9.5 drawn),
//     11 ft lane, 5 ft bike lane, 15 to 18 ft mall (16 drawn). The 24 ft
//     sidewalk zone is worked out from NACTO's 116 ft roadway in 164 ft [5];
//     its 18 + 6 split is typical.
//   Complete Streets (a city guide): Raleigh's Multi-Way Boulevard, Parallel
//     Parking [22], 154 ft, all sourced.
//   Dutch: Utrecht's Socrateslaan, profile 4 [23], a side lane on one side only.
//     The split of its 5.13 m side lane into lane and parking is typical.

type Side = 'l' | 'r'
const dir = (s: Side) => s === 'l' ? 'inbound' as const : 'outbound' as const
const mirror = (s: Side, strips: Segment[]) => s === 'l' ? strips : strips.reverse()
const total = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10
const buildings = { left: 'buildings', right: 'buildings' } as const
const crosswalk: StreetFeature = { id: 'xw-a', type: 'crosswalk', at: 230, length: 10, detectableWarnings: true }
const sections = [{ id: 'midblock', label: 'Midblock', at: 60 }, { id: 'crossing', label: 'At the crosswalk', at: 230 }]

const side = (s: Side): Segment[] => mirror(s, [
  { id: `sw-${s}`, type: 'sidewalk', width: 8 },
  { id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: dir(s), level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane' },
  { id: `bf-${s}`, type: 'buffer', width: 3, level: 'intermediate', surface: 'brick' },
  { id: `pk-${s}`, type: 'parking', width: 7 },
  { id: `ac-${s}`, type: 'travel-lane', width: 10, direction: dir(s), label: 'Side lane' },
  { id: `dr-${s}`, type: 'buffer', width: 4, level: 'sidewalk', surface: 'pavers', label: 'Drivable edge', shortLabel: 'Edge' },
  { id: `md-${s}`, type: 'median', width: 6, label: 'Side median', shortLabel: 'Median', items: [{ type: 'tree', spacing: 25, start: 17 }, { type: 'street-light', spacing: 75, start: 29 }] },
])

const crossed = ['pk-l', 'ac-l', 'dr-l', 'md-l', 'ln-1', 'de-l', 'md-c', 'de-r', 'ln-2', 'md-r', 'dr-r', 'ac-r', 'pk-r']

/** Exported so Stroad (and later Retrofit Strategies) can show the same street. */
export const multiwayBoulevard: StreetConfig = {
  kind: 'street',
  frontage: buildings,
  segments: [
    ...side('l'),
    { id: 'ln-1', type: 'travel-lane', width: 10, direction: 'inbound' },
    drivableEdge('de-l', 10),
    { id: 'md-c', type: 'median', width: 10, label: 'Center median', shortLabel: 'Median', items: [{ type: 'tree', spacing: 25, start: 17 }] },
    drivableEdge('de-r', 10),
    { id: 'ln-2', type: 'travel-lane', width: 10, direction: 'outbound' },
    ...side('r'),
  ],
  sections: [{ id: 'midblock', label: 'Midblock', at: 60 }],
  features: [
    { id: 'xw-a', type: 'crosswalk', at: 230, length: 10, across: crossed },
  ],
}

export const multiwayDescription = `A Boulevard drawn ${total(multiwayBoulevard)} ft wide. In the middle, one 10 ft through lane each way, with a raised, planted center median and a 4 ft low, sloped edge on each side of it, so fire trucks have 14 ft clear. On each side, from the middle out: a planted side median with a drivable edge, a calm one-way 10 ft side lane, parking, a brick strip, a raised 7 ft bike lane and an 8 ft sidewalk. Fire trucks may use the side median's edge too, keeping 14 ft clear beside parked cars.`

// Stitched: a state boulevard section wasn't found.
const stateSide = (s: Side): Segment[] => mirror(s, [
  { id: `sw-${s}`, type: 'sidewalk', width: 6 },
  { id: `fs-${s}`, type: 'furnishing', width: 9, items: [{ type: 'tree', spacing: 30 }] },
  { id: `pk-${s}`, type: 'parking', width: 10 },
  { id: `ac-${s}`, type: 'travel-lane', width: 11, direction: dir(s), label: 'Frontage lane' },
  { id: `md-${s}`, type: 'median', width: 26, label: 'Side median', shortLabel: 'Median', items: [{ type: 'tree', spacing: 40 }] },
  { id: `lx-${s}`, type: 'travel-lane', width: 10, direction: dir(s) },
  { id: s === 'l' ? 'ln-1' : 'ln-2', type: 'travel-lane', width: 10, direction: dir(s) },
])
const centerMedian: Segment = { id: 'md-c', type: 'median', width: 15.5, label: 'Center median', shortLabel: 'Median' }
const street = (left: Segment[], right: Segment[], middle = centerMedian): StreetConfig => ({
  kind: 'street',
  frontage: buildings,
  segments: [...left, middle, ...right],
  features: [crosswalk],
  sections,
})
const baseline = street(stateSide('l'), stateSide('r'))

const queensSide = (s: Side): Segment[] => mirror(s, [
  { id: `sw-${s}`, type: 'sidewalk', width: 18 },
  { id: `fs-${s}`, type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
  { id: `pk-${s}`, type: 'parking', width: 9.5 },
  { id: `ac-${s}`, type: 'travel-lane', width: 11, direction: dir(s), label: 'Side lane' },
  { id: `bk-${s}`, type: 'protected-bike-lane', width: 5, direction: dir(s), level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane' },
  { id: `md-${s}`, type: 'median', width: 16, label: 'Walking mall', shortLabel: 'Mall', items: [{ type: 'tree', offset: s === 'l' ? 12 : 4, spacing: 30 }, { type: 'bench', offset: s === 'l' ? 4 : 12, spacing: 60, start: 40 }] },
  { id: `lx-${s}`, type: 'travel-lane', width: 10, direction: dir(s) },
  { id: s === 'l' ? 'ln-1' : 'ln-2', type: 'travel-lane', width: 10, direction: dir(s) },
])
const nacto = street(queensSide('l'), queensSide('r'))

const raleighSide = (s: Side): Segment[] => mirror(s, [
  { id: `sw-${s}`, type: 'sidewalk', width: 10 },
  { id: `fs-${s}`, type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 40 }] },
  { id: `pk-${s}`, type: 'parking', width: 8.5 },
  { id: `ac-${s}`, type: 'travel-lane', width: 11, direction: dir(s), label: 'Access lane' },
  { id: `md-${s}`, type: 'median', width: 11, label: 'Side median', shortLabel: 'Median', items: [{ type: 'tree', spacing: 40 }] },
  { id: `lx-${s}`, type: 'travel-lane', width: 11, direction: dir(s) },
  { id: s === 'l' ? 'ln-1' : 'ln-2', type: 'travel-lane', width: 11, direction: dir(s) },
])
const raleigh = street(raleighSide('l'), raleighSide('r'), { ...centerMedian, width: 17, items: [{ type: 'tree', spacing: 40 }] })

const metres = (m: number) => Math.round((m / 0.3048) * 10) / 10
const path = (s: Side): Segment => ({ id: `bk-${s}`, type: 'protected-bike-lane', width: metres(4.01), direction: 'both', variant: 'cycle-track', surface: 'red', label: 'Two-way bike path', shortLabel: 'Bike path' })
const edgeStrip = (s: Side): Segment => ({ id: `es-${s}`, type: 'buffer', width: metres(1), surface: 'pavers', label: 'Paved edge strip', shortLabel: 'Edge' })
const dutch: StreetConfig = {
  kind: 'street',
  frontage: buildings,
  segments: [
    { id: 'sw-l', type: 'sidewalk', width: metres(2.32) },
    path('l'),
    edgeStrip('l'),
    { id: 'ln-1', type: 'travel-lane', width: metres(3.25), direction: 'inbound' },
    { id: 'md-c', type: 'median', width: metres(3.95), label: 'Rain garden median', shortLabel: 'Median', items: [{ type: 'tree', spacing: 30 }] },
    { id: 'ln-2', type: 'travel-lane', width: metres(3.25), direction: 'outbound' },
    edgeStrip('r'),
    path('r'),
    { id: 'sw-r', type: 'sidewalk', width: metres(2.19) },
    { id: 'ps-r', type: 'buffer', width: metres(1.05), surface: 'pavers', label: 'Paved strip', shortLabel: 'Strip' },
    { id: 'ac-r', type: 'travel-lane', width: metres(3.13), direction: 'outbound', marking: 'none', label: 'Side lane' },
    { id: 'pk-r', type: 'parking', width: metres(2) },
    { id: 'so-r', type: 'sidewalk', width: metres(2.8), label: 'Sidewalk' },
  ],
  features: [crosswalk],
  sections,
}

const data: ViewerData = {
  id: 'ART-BLV-02',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `No state boulevard design was found, so this is pieced together, with the side lane drawn as a frontage road. From each property line in: a 6 ft sidewalk, 9 ft of planting, 10 ft of parking, an 11 ft one-way lane, a 26 ft side median (California's highway rule for frontage roads) and two 10 ft through lanes. A 15.5 ft raised median divides the directions. Through lanes are 35 mph; the side lanes 25 to 30 mph. No bike lanes are drawn. The crosswalk is typical. Right of way: ${total(baseline)} ft.`,
      cite: [9, 17, 18, 19, 20],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `The baseline through lanes and center median, with the edges of New York City's Queens Boulevard, a built street; NACTO's own drawing gives only total widths. From each property line in: an 18 ft sidewalk, 6 ft of planting, 9.5 ft of parking, an 11 ft side lane, a 5 ft raised bike lane, a 16 ft walking mall with trees and benches, and two 10 ft through lanes. A 15.5 ft median divides the directions. NACTO gives no speed on its boulevard page. The crosswalk is typical. Right of way: ${total(nacto)} ft.`,
      cite: [5, 21],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Raleigh's Multi-Way Boulevard with parallel parking, as Raleigh publishes it. From each property line in: a 10 ft sidewalk, 6 ft of planting with trees, 8.5 ft of parking, an 11 ft one-way access lane, an 11 ft planted side median and two 11 ft through lanes. A 17 ft median divides the directions. Raleigh draws no bike lanes and gives no speed. The crosswalk is typical. Two through lanes each way is this system's most. Right of way: ${total(raleigh)} ft.`,
      cite: [22],
      config: raleigh,
    },
    {
      id: 'commonway',
      description: multiwayDescription,
      cite: [2, 3],
      config: multiwayBoulevard,
    },
    {
      id: 'dutch',
      description: `Utrecht's Socrateslaan, a city boulevard with a side lane on one side only, and the closest Dutch street found. From left: a 7.6 ft (2.32 m) sidewalk, 13.2 ft (4.01 m) two-way bike path, 3.3 ft edge strip, 10.7 ft (3.25 m) lane, 13 ft (3.95 m) rain garden median, 10.7 ft lane, edge strip, two-way bike path, 7.2 ft sidewalk, 3.4 ft paved strip, then a side lane with parking, 16.8 ft (5.13 m), and a 9.2 ft (2.80 m) sidewalk. In 2025 the city ordered its side lanes removed. Right of way: ${total(dutch)} ft (${(total(dutch) * 0.3048).toFixed(2)} m).`,
      cite: [23, 24],
      config: dutch,
    },
  ],
}

export default data
