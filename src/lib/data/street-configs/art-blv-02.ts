import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Boulevard, ART-BLV-02: the street the page describes, redrawn 2026-12-29 to
// match its guidance table. One through lane each way with a raised center
// median, and a calm one-way side lane on each edge.
// Sourced (this page's References): [3] San Francisco Better Streets Plan
// (archived): side medians preferably 10 ft, 6 ft of it planting; over 100 ft
// between property lines; 14 ft clear beside parked cars, median included.
// [2] Jacobs, Rofe and Macdonald, "Guidelines for the Design of Multiple
// Roadway Boulevards" (UCTC): parking lanes 6 or 7 ft, closely spaced trees.
// The Commonway System's own: 10 ft lanes at 35 mph, 7 ft bike lanes. The 10 ft
// side lane plus the 4 ft drivable strip makes the 14 ft kept clear for fire
// trucks. The 8 ft sidewalk, 3 ft strip beside the bike lane, 10 ft center
// median and 25 ft tree spacing are drawn sizes, not sourced numbers.

const side = (s: 'l' | 'r'): Segment[] => {
  const direction = s === 'l' ? 'inbound' : 'outbound'
  const strips: Segment[] = [
    { id: `sw-${s}`, type: 'sidewalk', width: 8 },
    { id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction, level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane' },
    { id: `bf-${s}`, type: 'buffer', width: 3, level: 'intermediate', surface: 'brick' },
    { id: `pk-${s}`, type: 'parking', width: 7 },
    { id: `ac-${s}`, type: 'travel-lane', width: 10, direction, label: 'Side lane' },
    { id: `dr-${s}`, type: 'buffer', width: 4, level: 'sidewalk', surface: 'pavers', label: 'Drivable edge', shortLabel: 'Edge' },
    { id: `md-${s}`, type: 'median', width: 6, label: 'Side median', shortLabel: 'Median', items: [{ type: 'tree', spacing: 25, start: 17 }, { type: 'street-light', spacing: 75, start: 29 }] },
  ]
  return s === 'l' ? strips : strips.reverse()
}

const crossed = ['pk-l', 'ac-l', 'dr-l', 'md-l', 'ln-1', 'md-c', 'ln-2', 'md-r', 'dr-r', 'ac-r', 'pk-r']

/** Exported so Stroad (and later Retrofit Strategies) can show the same street. */
export const multiwayBoulevard: StreetConfig = {
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments: [
    ...side('l'),
    { id: 'ln-1', type: 'travel-lane', width: 10, direction: 'inbound' },
    { id: 'md-c', type: 'median', width: 10, label: 'Center median', shortLabel: 'Median', items: [{ type: 'tree', spacing: 25, start: 17 }] },
    { id: 'ln-2', type: 'travel-lane', width: 10, direction: 'outbound' },
    ...side('r'),
  ],
  sections: [{ id: 'midblock', label: 'Midblock', at: 60 }],
  features: [
    { id: 'xw-a', type: 'crosswalk', at: 230, length: 10, across: crossed },
  ],
}

export const multiwayDescription = 'A Boulevard drawn 120 ft wide. In the middle, one 10 ft through lane each way with a raised, planted center median between them. On each side, a planted median, then a calm one-way side lane, a parking lane, a raised 7 ft bike lane and the sidewalk. The edge of each side median is low enough for a fire truck to drive onto, which keeps 14 ft clear beside parked cars. San Francisco prefers side medians 10 ft wide, as drawn.'

const data: ViewerData = {
  id: 'ART-BLV-02',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'commonway',
      description: multiwayDescription,
      cite: [2, 3],
      config: multiwayBoulevard,
    },
  ],
}

export default data
