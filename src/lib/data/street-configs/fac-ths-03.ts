import type { SiteArea, SiteConfig, SiteRow, SiteStreet, SiteThing } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Transit Hub / Station, FAC-THS-03. Citation numbers are this page's References.
//
// Sourced or decided:
//   order of arrival: walking, biking, bus, drop-off, park and ride last [2]
//   (docs/decisions.md); farthest bus bay at most about 500 ft from the station
//   entrance [2]; four sawtooth bays, 70 ft long with a 6 ft indent, buses
//   pull out forward, and an 8 ft clear walkway along 3 or 4 bays [2]; shelter
//   and seats at waiting places [1]; bike parking close to the entrance. The
//   street is Default Collector (col-def-01): 6 ft sidewalks, 7 ft raised bike
//   lanes, 4 ft planted strips, 10 ft lanes.
// TYPICAL, not sourced: the site layout, station and platform sizes, drop-off
//   lanes, rack and dock counts, shelter sizes, and the whole "Buses across the
//   street" layout.

const street = (features: SiteStreet['features']): SiteStreet => ({
  id: 'st',
  along: 'x',
  at: 172,
  features,
  segments: [
    { id: 'sw-l', type: 'sidewalk', width: 6 },
    { id: 'bk-l', type: 'protected-bike-lane', width: 7, level: 'intermediate', direction: 'inbound' },
    { id: 'fs-l', type: 'furnishing', width: 4, items: [{ type: 'tree', spacing: 30 }] },
    { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound' },
    { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound' },
    { id: 'fs-r', type: 'furnishing', width: 4, items: [{ type: 'tree', spacing: 30 }] },
    { id: 'bk-r', type: 'protected-bike-lane', width: 7, level: 'intermediate', direction: 'outbound' },
    { id: 'sw-r', type: 'sidewalk', width: 6 },
  ] satisfies Segment[],
})

type B = [number, number, number, number]
const area = (id: string, type: SiteArea['type'], box: B, more: Partial<SiteArea> = {}): SiteArea => ({ id, type, box, ...more })

const station: SiteArea[] = [
  area('track', 'track', [0, 0, 420, 30], { tracks: 2, label: 'Railroad tracks', rank: 3 }),
  area('plat', 'walk', [20, 30, 356, 16], { warning: ['up'], label: 'Train platform', rank: 1 }),
  area('hall', 'building', [296, 46, 52, 40], { label: 'Station', rank: 1, doors: [{ at: [330, 86], width: 12, label: 'Entrance' }] }),
]
const trains = [
  { who: 'train' as const, at: [130, 22] as [number, number], turn: 90 },
  { who: 'train' as const, at: [224, 22] as [number, number], turn: 90 },
]

const BAYS = 4
const commonway: SiteConfig = {
  kind: 'site',
  size: [420, 226],
  streets: [street([
    { id: 'bus-out', type: 'driveway', at: 15, length: 26, side: 'left' },
    { id: 'bus-in', type: 'driveway', at: 277, length: 26, side: 'left' },
    { id: 'drop-out', type: 'driveway', at: 391, length: 14, side: 'left' },
    { id: 'drop-in', type: 'driveway', at: 411, length: 14, side: 'left' },
  ])],
  areas: [
    ...station,
    { id: 'bus', type: 'paving', points: [[2, 96], [290, 96], [290, 172], [264, 172], [264, 130], [28, 130], [28, 172], [2, 172]], label: 'Buses only', rank: 2 },
    { id: 'loop', type: 'paving', points: [[384, 92], [418, 92], [418, 172], [404, 172], [404, 106], [398, 106], [398, 172], [384, 172]] },
    area('court', 'plaza', [10, 46, 286, 34]),
    area('front', 'plaza', [290, 86, 94, 86]),
    area('green', 'planting', [34, 134, 224, 34], { radius: 6 }),
    area('bikes', 'room', [352, 46, 28, 36], { label: 'Secure bike parking', rank: 1, doors: [{ at: [366, 82], width: 6 }] }),
    area('adrop', 'marked', [385, 108, 9, 28], { label: 'Accessible drop-off', rank: 1 }),
    area('gdrop', 'marked', [385, 144, 9, 24], { label: 'Other drop-off', rank: 2 }),
  ],
  rows: [
    { id: 'bays', type: 'sawtooth', at: [10, 80], count: BAYS, facing: 'up', label: 'Sawtooth bus bays', rank: 1, full: [0, 1, 3] },
    { id: 'tier', type: 'two-tier', at: [354, 48], count: 16, facing: 'up' },
    { id: 'tier2', type: 'two-tier', at: [354, 65], count: 8, facing: 'down' },
    { id: 'share', type: 'dock', at: [292, 154], count: 12, facing: 'up', label: 'Bike share', rank: 2 },
  ],
  things: [
    { id: 'sh', type: 'shelter', at: [[45, 66], [115, 66], [185, 66], [255, 66]], size: 16, facing: 'down', label: 'Shelters and seats', rank: 2 },
    { id: 'bn', type: 'bench', at: [[66, 68], [136, 68], [206, 68], [276, 68]], facing: 'down' },
    { id: 'tr', type: 'tree', size: 24, at: [[52, 150], [84, 150], [116, 150], [148, 150], [180, 150], [212, 150], [244, 150]] },
    { id: 'tr2', type: 'tree', size: 20, at: [[304, 118], [360, 118], [360, 148]] },
  ],
  figures: [
    ...trains,
    { who: 'walker', at: [180, 40], turn: 90 },
    { who: 'wheelchair', at: [368, 108], turn: 90 },
    { who: 'walker', at: [150, 60], turn: 90 },
    { who: 'adult-child', at: [316, 110] },
    { who: 'sedan', at: [391, 122] },
  ],
  routes: [
    { id: 'far', by: 'walk', line: [[22, 78], [22, 74], [291, 74], [291, 92], [324, 92], [330, 87]], label: 'Farthest bus bay to the entrance', measure: true },
    { id: 'near', by: 'walk', line: [[330, 176], [330, 87]], label: 'Sidewalk to the entrance', measure: true },
    { id: 'bike', by: 'bike', line: [[380, 182], [368, 182], [366, 84]], label: 'Bike lane to bike parking' },
  ],
  spans: [
    { id: 'bay', from: [80, 124], to: [150, 124], label: 'One bay' },
    { id: 'walkw', from: [150, 72], to: [150, 80], label: 'Clear walk', rank: 2 },
  ],
}

const across: SiteConfig = {
  kind: 'site',
  size: [420, 226],
  streets: [street([])],
  areas: [
    ...station,
    area('court', 'plaza', [20, 46, 276, 66]),
    area('front', 'plaza', [296, 86, 76, 26]),
    area('road', 'paving', [0, 112, 420, 28]),
    area('x1', 'marked', [150, 112, 14, 28], { label: 'Crossing the road', rank: 1 }),
    area('x2', 'marked', [323, 112, 14, 28]),
    area('curb', 'walk', [10, 140, 270, 14], { label: 'Straight bus curb', rank: 1 }),
    area('walk2', 'walk', [323, 140, 14, 32]),
    area('gdrop', 'marked', [296, 112, 27, 9], { label: 'Car drop-off', rank: 1 }),
  ],
  rows: [{ id: 'racks', type: 'rack', at: [34, 60], count: 4, facing: 'down', label: 'Bike racks', rank: 2 }],
  things: [
    { id: 'sh', type: 'shelter', at: [140, 149], size: 16, facing: 'up', label: 'Shelters and seats', rank: 2 },
    { id: 'tr2', type: 'tree', size: 20, at: [[304, 162], [360, 162], [190, 68], [120, 68]] },
  ],
  figures: [
    ...trains,
    { who: 'bus', at: [32, 133], turn: 270 },
    { who: 'bus', at: [92, 133], turn: 270 },
    { who: 'bus', at: [214, 133], turn: 270 },
    { who: 'sedan', at: [309, 117], turn: 270 },
    { who: 'sedan', at: [358, 117], turn: 270 },
    { who: 'walker', at: [157, 126] },
    { who: 'walker-dress', at: [100, 148], turn: 90 },
  ],
  routes: [
    { id: 'far', by: 'walk', line: [[22, 146], [157, 146], [157, 92], [318, 92], [330, 87]], label: 'Farthest bus to the entrance', measure: true },
    { id: 'near', by: 'walk', line: [[330, 176], [330, 87]], label: 'Sidewalk to the entrance', measure: true },
  ],
}

const data: ViewerData = {
  id: 'FAC-THS-03',
  views: [{ id: 'plan', label: 'Top down', kind: 'site-plan' }],
  configs: [
    {
      id: 'baseline',
      label: 'Buses across the street',
      description: 'A typical layout, not a standard. Buses stop along a straight curb on the far side of a road from the station entrance. Riders changing to the train walk to a crossing, cross the road and then walk on to the door. The car drop-off takes the closest spot to the entrance. People walking from the street sidewalk must also cross that road. A few bike racks sit at the far end of the site, away from the door. Trains stop at a platform behind the station. Buses on a straight curb need much more curb length than angled bays.',
      cite: [2],
      config: across,
    },
    {
      id: 'commonway',
      description: 'A rail platform and station entrance share one site with four angled bus bays. Each bay is 70 ft long with a 6 ft indent, so buses pull out forward. An 8 ft clear walkway runs along the bays, with shelters and seats. Riders from the farthest bay walk to the entrance without crossing a road, well within a 500 ft target. From the street sidewalk the walk is shorter still. Secure bike parking and bike share sit by the entrance. Accessible drop-off is nearer the door than other drop-off. There is no park-and-ride lot. The layout, shelter sizes and the drop-off lanes are typical.',
      cite: [2],
      config: commonway,
    },
  ],
}

export default data
