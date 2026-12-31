import type { SiteArea, SiteConfig, SiteRow, SiteStreet, SiteThing } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Park-and-Ride, FAC-PNR-06. Citation numbers are this page's References.
//
// Sourced or decided:
//   at the end of a line, outside the walkable center; accessible spaces,
//   drop-off, bus stops and bike parking closest to the platform, other cars
//   farther out (docs/decisions.md and the page); farthest space no more than
//   1,500 ft from the station [5]; accessible route from accessible parking and
//   the sidewalk to the platform [4]; 4 accessible spaces for 76 to 100, one a
//   van space (2010 ADA Standards 208, read for FAC-SPL-04). 9 by 18 ft spaces
//   and 24 ft aisles follow FAC-SPL-04. The street is Default Collector
//   (col-def-01): 6 ft sidewalks, 7 ft raised bike lanes, 4 ft planted strips,
//   10 ft lanes.
// TYPICAL, not sourced: the 100 spaces (the same in both), the walkway, where
//   each thing sits, and the whole "Lot first" layout.

const street = (features: SiteStreet['features']): SiteStreet => ({
  id: 'st',
  along: 'x',
  at: 206,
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
const park = (id: string, x: number, y: number, count: number, facing: 'up' | 'down'): SiteRow => ({ id, type: 'parking', at: [x, y], count, facing, label: 'Other parking', full: 0.75 })
const accessible = (x: number, y: number): SiteRow[] => [
  { id: 'acc', type: 'accessible', at: [x, y], count: 3, facing: 'up', label: 'Accessible spaces', rank: 1 },
  { id: 'van', type: 'accessible', at: [x + 39, y], count: 1, pitch: 11, facing: 'up', label: 'Accessible spaces', rank: 1, full: [] },
]

// The station: the track ends here, and the platform lies beside it.
const station: SiteArea[] = [
  area('track', 'track', [0, 2, 300, 16], { label: 'End of the line', rank: 1 }),
  area('plat', 'walk', [20, 18, 274, 16], { label: 'Train platform', warning: ['up'], rank: 1 }),
]
const stop: SiteThing[] = [{ id: 'buffer', type: 'barrier-block', at: [303, 10], facing: 'right', size: 12 }]
const aroundTrees: [number, number][] = [[316, 12], [342, 26], [368, 10], [388, 34], [384, 66], [388, 98], [383, 132], [388, 164], [382, 188]]
const train = { who: 'train' as const, at: [170, 10] as [number, number], turn: 90 }

const commonway: SiteConfig = {
  kind: 'site',
  size: [400, 260],
  streets: [street([
    { id: 'dw1', type: 'driveway', at: 16, length: 24, side: 'left' },
    { id: 'dw2', type: 'driveway', at: 348, length: 24, side: 'left' },
  ])],
  areas: [
    ...station,
    area('drive', 'paving', [4, 66, 356, 24]),
    area('cross-l', 'paving', [4, 90, 24, 116]),
    area('cross-r', 'paving', [336, 90, 24, 116]),
    area('field', 'paving', [28, 98, 308, 108]),
    area('plaza', 'walk', [28, 34, 308, 14]),
    area('busstop', 'walk', [28, 48, 88, 18]),
    area('dropwalk', 'walk', [186, 48, 150, 18]),
    area('drop', 'marked', [198, 66, 62, 9], { label: 'Drop-off', rank: 1 }),
    area('s1', 'planting', [28, 90, 148, 8], { radius: 2 }),
    area('s1b', 'planting', [186, 90, 150, 8], { radius: 2 }),
    area('s2', 'planting', [32, 158, 144, 6], { radius: 2, label: 'Strips with trees', rank: 3 }),
    area('s2b', 'planting', [186, 158, 144, 6], { radius: 2 }),
    area('walkway', 'walk', [176, 48, 10, 158], { label: 'Direct raised walkway', rank: 1 }),
    area('bikepath', 'walk', [364, 40, 10, 166]),
    area('bikepath2', 'walk', [336, 40, 28, 10]),
  ],
  rows: [
    { id: 'racks', type: 'two-tier', at: [268, 49], count: 30, facing: 'up', label: 'Bike parking', rank: 1, moved: 'now by the platform' },
    ...accessible(118, 48),
    park('a1', 32, 98, 16, 'up'),
    park('a2', 186, 98, 16, 'up'),
    park('b1', 32, 140, 16, 'down'),
    park('b2', 186, 140, 16, 'down'),
    park('c1', 32, 164, 16, 'up'),
    park('c2', 186, 164, 16, 'up'),
  ],
  things: [
    ...stop,
    { id: 'sh-bus', type: 'shelter', at: [[52, 58], [94, 58]], size: 16, facing: 'down', label: 'Bus stops', rank: 1, moved: 'now by the platform' },
    { id: 'tr', type: 'tree', size: 18, at: [[44, 94], [74, 94], [104, 94], [134, 94], [164, 94], [198, 94], [228, 94], [258, 94], [288, 94], [318, 94], [44, 161], [74, 161], [104, 161], [134, 161], [164, 161], [198, 161], [228, 161], [258, 161], [288, 161], [318, 161], ...aroundTrees], label: 'Trees', rank: 3 },
  ],
  figures: [
    train,
    { who: 'bus', at: [52, 72], turn: 90 },
    { who: 'bus', at: [98, 72], turn: 90 },
    { who: 'sedan', at: [230, 71], turn: 90 },
    { who: 'walker', at: [215, 56] },
    { who: 'wheelchair', at: [181, 62], turn: 180 },
    { who: 'walker', at: [181, 130] },
    { who: 'walker-dress', at: [110, 26], turn: 90 },
    { who: 'walker', at: [250, 40], turn: 90 },
  ],
  routes: [
    { id: 'far', by: 'walk', line: [[37, 182], [37, 194], [181, 194], [181, 35]], label: 'Farthest space to the platform', measure: true },
    { id: 'bus', by: 'walk', line: [[72, 62], [72, 34]], label: 'Bus stop to the platform', measure: true },
    { id: 'bike', by: 'bike', line: [[394, 214], [369, 214], [369, 45], [308, 45]], label: 'Bike lane to bike parking' },
  ],
}

const lotFirst: SiteConfig = {
  kind: 'site',
  size: [400, 260],
  streets: [street([
    { id: 'dw1', type: 'driveway', at: 44, length: 24, side: 'left' },
    { id: 'dw2', type: 'driveway', at: 324, length: 24, side: 'left' },
  ])],
  areas: [
    ...station,
    area('field', 'paving', [28, 40, 308, 166], { label: 'Open asphalt' }),
    area('plaza', 'walk', [28, 34, 308, 8]),
    area('corner', 'walk', [346, 170, 44, 30]),
  ],
  rows: [
    { id: 'racks', type: 'rack', at: [352, 176], count: 4, facing: 'down', pitch: 4, label: 'Bike parking', rank: 1 },
    ...accessible(58, 42),
    park('a1', 114, 42, 21, 'up'),
    park('b1', 70, 84, 25, 'down'),
    park('c1', 70, 102, 25, 'up'),
    park('d1', 70, 146, 25, 'down'),
  ],
  things: [
    ...stop,
    { id: 'sh-bus', type: 'shelter', at: [46, 209], size: 14, facing: 'down', label: 'Bus stops', rank: 1 },
    { id: 'tr', type: 'tree', size: 18, at: aroundTrees, label: 'Trees', rank: 3 },
  ],
  figures: [
    train,
    { who: 'bus', at: [46, 228], turn: 90 },
    { who: 'walker', at: [46, 196] },
    { who: 'walker', at: [240, 26], turn: 90 },
  ],
  routes: [
    { id: 'far', by: 'walk', line: [[292, 165], [292, 172], [66, 172], [66, 36]], label: 'Farthest space to the platform', measure: true },
    { id: 'bus', by: 'walk', line: [[62, 209], [62, 172], [50, 172], [50, 34]], label: 'Bus stop to the platform', measure: true },
    { id: 'bike', by: 'bike', line: [[394, 214], [368, 214], [368, 184]], label: 'Bike lane to bike parking' },
  ],
}

const data: ViewerData = {
  id: 'FAC-PNR-06',
  views: [{ id: 'plan', label: 'Top down', kind: 'site-plan' }],
  configs: [
    {
      id: 'baseline',
      label: 'Lot first',
      description: 'A typical layout, not a standard. A wide field of parking lies between the street and the train platform. It has 100 spaces, four of them accessible, beside the platform. The track ends here, with open land around it, not a town center. The bus stop is out on the street, so bus riders cross the whole lot on foot. A few bike racks stand at a far corner of the site. No raised walkway leads through the parking. People walk in the driving aisles and between cars. The layout puts car storage closest to the station and leaves everyone else to find a way across.',
      config: lotFirst,
    },
    {
      id: 'commonway',
      description: 'An end-of-line station with open land around it, not a walkable town center. Right beside the platform are bus stops, four accessible spaces, a drop-off curb and bike parking. The other 96 car spaces lie farther out, in rows broken by planted strips with trees. One direct raised walkway runs from the street sidewalk through the lot to the platform. A path brings people biking from the raised bike lane to the bike parking. The farthest car space is a few hundred ft from the platform, well within the 1,500 ft one agency sets as a limit. The number of spaces and the layout are typical. Accessible routes reach the platform from the parking, the bus stops and the sidewalk.',
      cite: [4, 5],
      config: commonway,
    },
  ],
}

export default data
