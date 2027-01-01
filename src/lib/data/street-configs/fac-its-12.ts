import { transitSide } from '$lib/viewer/cutaway/transit'
import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import { upDown } from '$lib/viewer/site/plan'
import { transitTop } from '$lib/viewer/site/transit'
import type { Box, SiteArea, SiteConfig } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Intercity Train Station, FAC-ITS-12. Citation numbers are this page's References.
//
// Sourced or decided:
//   platform 16 ft wide with a track on one side, 30 ft between two tracks [5],
//   12 ft at a small stop [8]; 6 ft clear behind the edge [7]; platform level with
//   the train floor, 48 in, or about 15 in for two-level trains [13]; platforms 700
//   ft long or more [8], longer than the drawing; underpass 14 ft wide with 10 ft of
//   headroom; buses within about 500 ft of the entrance; entrances on both sides.
//   A low 8 in platform, too low for level boarding, beside freight track [13].
// TYPICAL, not sourced: everything else. Tracks raised so the underpass is level
//   with the streets, 13 ft per track, building, canopy and square sizes, the
//   streets, and the whole edge-of-town version.

type Height = 'high' | 'low'
const PH: Record<Height, number> = { high: 4, low: 1.25 }
const EDGE = 4.65

const big = (h: Height): CutawayConfig => {
  const p = PH[h]
  const L = 45
  return {
    kind: 'cutaway',
    kit: transitSide,
    top: 35,
    ground: [
      { id: 'bus', type: 'road', width: 11, z: 0 },
      { id: 'sq', type: 'walk', width: 34, z: 0.5, label: 'Station square', shortLabel: 'Square' },
      { id: 'ps', type: 'walk', width: 85, z: 0.5 },
      { id: 'ot', type: 'walk', width: 20, z: 0.5, label: 'Other side of town', shortLabel: 'Town' },
    ],
    levels: [{ id: 'up', kind: 'bridge', x: L, z: 13.5, thick: 3, piers: [L + 13, L + 82], ground: [
      { id: 'sp', type: 'platform', width: 16, z: p, warning: 'right', label: 'Side platform' },
      { id: 'ta', type: 'track', width: 13, z: 0 },
      { id: 'tb', type: 'track', width: 13, z: 0 },
      { id: 'ip', type: 'platform', width: 30, z: p, warning: 'both', label: 'Middle platform' },
      { id: 'tc', type: 'track', width: 13, z: 0 },
    ] }],
    links: [
      { id: 'e1', kind: 'elevator', x: L + 4, stops: ['ps', 'up/sp'], doors: 'right', label: 'Elevator' },
      { id: 'e2', kind: 'elevator', x: L + 57, stops: ['ps', 'up/ip'], doors: 'both', label: 'Elevator' },
    ],
    things: [
      { id: 'b', type: 'bus', x: 5.6, on: 'bus', label: 'Local bus' },
      { id: 't1', type: 'train', stock: 'intercity', x: L + 16 + EDGE, on: 'up/ta', floor: p, facing: 'left', label: 'Intercity train' },
      { id: 't3', type: 'train', stock: 'intercity', x: L + 72 + EDGE, on: 'up/tc', floor: p, facing: 'left' },
      { id: 'tr', type: 'tree', x: 26, on: 'sq', size: 18 },
    ],
    people: [
      { who: 'walker', x: 16, on: 'sq', facing: 'right' }, { who: 'wheelchair', x: 38, on: 'sq', facing: 'right' },
      { who: 'walker-dress', x: L + 20, on: 'ps', facing: 'left' }, { who: 'cane', x: L + 34, on: 'ps', facing: 'right' }, { who: 'walker', x: L + 76, on: 'ps', facing: 'left' },
      { who: 'walker', x: L + 10.5, on: 'up/sp', facing: 'right' }, { who: 'stroller', x: L + 48, on: 'up/ip' }, { who: 'wheelchair', x: L + 66, on: 'up/ip', facing: 'right' },
      { who: 'adult-child', x: 140, on: 'ot' },
    ],
    heights: [
      { id: 'hr', x: L + 28, from: 0.5, to: 10.5, label: 'Underpass headroom', rank: 1 },
      { id: 'ph', x: L + 40, from: 13.5, to: 13.5 + p, label: 'Platform height', rank: 1, inches: true },
    ],
  }
}

const small = (h: Height): CutawayConfig => {
  const p = PH[h]
  return {
    kind: 'cutaway',
    kit: transitSide,
    top: 26,
    ground: [
      { id: 'df', type: 'floor', width: 22, z: 0.5 },
      { id: 'rp', type: 'walk', width: 46, z: 0.5, zEnd: p, label: 'Gentle slope, no steps', shortLabel: 'Slope' },
      { id: 'sp', type: 'platform', width: 12, z: p, warning: 'right', label: 'Platform' },
      { id: 'ta', type: 'track', width: 13, z: 0, label: 'Track' },
      { id: 'gr', type: 'grass', width: 15, z: 0 },
    ],
    structures: [{ id: 'dp', x: 0, width: 22, z: 0.5, label: 'Old depot, now a waiting room', walls: { left: 'solid', right: 'glass' }, floors: [{ id: 'f', use: 'open', height: 13 }] }],
    things: [
      { id: 't1', type: 'train', stock: 'intercity', x: 80 + EDGE, on: 'ta', floor: p, facing: 'left', label: 'Intercity train' },
      { id: 'bn', type: 'bench', x: 7, on: 'dp/f' },
      { id: 'br', type: 'bike-rack', x: 32, on: 'rp', label: 'Bike racks' },
      { id: 'lt', type: 'street-light', size: 14, x: 69, on: 'sp' },
    ],
    people: [
      { who: 'seated', x: 7, on: 'dp/f', facing: 'right' }, { who: 'walker', x: 15, on: 'dp/f', facing: 'right' },
      { who: 'wheelchair', x: 52, on: 'rp', facing: 'right' }, { who: 'cane', x: 74, on: 'sp', facing: 'right' },
    ],
    heights: [{ id: 'ph', x: 99, from: 0, to: p, label: 'Platform height', rank: 1, inches: true }],
    slopes: [{ id: 's', on: 'rp', label: 'Slope', rank: 1 }],
  }
}

const edgeSide: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  top: 22,
  ground: [
    { id: 'p1', type: 'parking', width: 18, z: 0, label: 'Parking' },
    { id: 'ai', type: 'road', width: 24, z: 0 },
    { id: 'p2', type: 'parking', width: 18, z: 0 },
    { id: 'sp', type: 'platform', width: 12, z: 8 / 12, label: 'Low platform', shortLabel: 'Platform' },
    { id: 'ta', type: 'track', width: 13, z: 0 },
    { id: 'gr', type: 'grass', width: 15, z: 0 },
  ],
  things: [
    { id: 'c1', type: 'car', side: true, x: 9, on: 'p1', facing: 'left' },
    { id: 'c2', type: 'car', side: true, x: 51, on: 'p2' },
    { id: 't1', type: 'train', stock: 'intercity', x: 72 + EDGE, on: 'ta', floor: 1.25, facing: 'left', label: 'Intercity train' },
  ],
  people: [{ who: 'walker', x: 30, on: 'ai', facing: 'right' }, { who: 'cane', x: 67, on: 'sp', facing: 'right' }],
  detail: { x: 72, z: 0.65, radius: 1.3, label: 'Step up into the train', heights: [{ from: 0, to: 8 / 12, x: 71.3, label: 'Platform' }, { from: 8 / 12, to: 1.25, x: 71.7, label: 'Step' }] },
}

// ---------------------------------------------------------------------------
// Top down. Same order and widths as the side views, from the bottom of the drawing up.

const area = (id: string, type: SiteArea['type'], box: Box, more: Partial<SiteArea> = {}): SiteArea => ({ id, type, box, ...more })
const W = 400
const town: Segment[] = [
  { id: 'ln-l', type: 'travel-lane', width: 11, direction: 'inbound' },
  { id: 'ln-r', type: 'travel-lane', width: 11, direction: 'outbound' },
  { id: 'fs-r', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 32 }] },
  { id: 'sw-r', type: 'sidewalk', width: 8 },
]
const bigPlan: SiteConfig = {
  kind: 'site',
  kit: transitTop,
  size: [W, 222],
  ground: 'walk',
  streets: [{ id: 'st', along: 'x', at: 161, segments: town, cast: 'none' }],
  areas: [
    area('tc', 'track', [0, 42, W, 13]),
    area('ip', 'walk', [0, 55, W, 30], { warning: ['up', 'down'] }),
    area('tab', 'track', [0, 85, W, 26], { tracks: 2 }),
    area('sp', 'walk', [0, 111, W, 16], { warning: ['up'] }),
    area('sq', 'plaza', [0, 127, 326, 34]),
    area('sq2', 'plaza', [326, 127, 66, 22]),
    area('sq3', 'plaza', [392, 127, 8, 34]),
    area('ot', 'plaza', [0, 22, W, 20]),
    ...[[6, 90], [102, 84], [220, 80], [306, 88]].map(([x, w], i) => area(`n${i}`, 'building', [x, 0, w, 20], {})),
    ...[[6, 90], [102, 84], [196, 96], [300, 94]].map(([x, w], i) => area(`s${i}`, 'building', [x, 200, w, 22])),
    area('hall', 'building', [60, 127, 112, 18], { label: 'Station', rank: 1, doors: [{ at: [150, 145], width: 10 }] }),
    area('bk', 'room', [232, 128, 52, 18], { label: 'Bike parking', rank: 1, doors: [{ at: [240, 146], width: 6 }] }),
    area('up', 'canopy', [196, 34, 14, 101], { label: 'Underpass below the tracks', rank: 1 }),
    area('e1', 'elevator', [180, 118, 8, 8], { facing: 'right' }),
    area('e2', 'elevator', [180, 66, 8, 8], { facing: 'right', label: 'Elevator, with stairs across', rank: 2 }),
    area('str1', 'stairs', [214, 119, 28, 7], { facing: 'right' }),
    area('str2', 'stairs', [214, 66, 28, 8], { facing: 'right' }),
    area('dr', 'paving', [326, 149, 66, 12]),
    area('dm', 'marked', [331, 151, 56, 9], { label: 'Accessible drop-off', rank: 1 }),
  ],
  rows: [{ id: 'tt', type: 'two-tier', at: [246, 129], count: 24, facing: 'up' }],
  things: [
    { id: 't1', type: 'train', stock: 'intercity', cars: 3, at: [250, 105.7], facing: 'right' },
    { id: 't3', type: 'train', stock: 'intercity', cars: 2, at: [110, 49.7], facing: 'left' },
    { id: 'bn', type: 'bench', at: [[70, 70], [120, 70], [290, 70], [340, 70]] },
    { id: 'sh', type: 'shelter', at: [110, 157], size: 16, facing: 'down', label: 'Bus stop', rank: 1 },
    { id: 'tr', type: 'tree', size: 18, at: [[24, 144], [298, 140], [388, 138]] },
    { id: 'tn', type: 'tree', size: 14, at: [[60, 31], [176, 31], [290, 31], [350, 31]] },
  ],
  figures: [
    { who: 'bus', at: [112, 167], turn: 90 }, { who: 'bus', at: [40, 167], turn: 90 }, { who: 'sedan', at: [346, 155.5], turn: 90 }, { who: 'sedan', at: [250, 178], turn: -90 },
    { who: 'walker', at: [203, 150], turn: 180 }, { who: 'wheelchair', at: [190, 148], turn: -90 }, { who: 'adult-child', at: [150, 152], turn: -90 }, { who: 'cyclist', at: [222, 154], turn: -90 },
    { who: 'walker-dress', at: [203, 29] }, { who: 'walker', at: [240, 32], turn: 90 }, { who: 'stroller', at: [130, 32], turn: -90 },
    { who: 'walker', at: [90, 61], turn: 180 }, { who: 'wheelchair', at: [150, 76], turn: 90 }, { who: 'adult-child', at: [270, 78] }, { who: 'walker', at: [270, 119], turn: 180 }, { who: 'cane', at: [330, 119], turn: 180 },
  ],
  spans: [
    { id: 'ipw', from: [310, 55], to: [310, 85], label: 'Middle platform' },
    { id: 'spw', from: [30, 111], to: [30, 127], label: 'Side platform' },
  ],
}

const crossStreet: Segment[] = [
  { id: 'sw-l', type: 'sidewalk', width: 8 },
  { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound' },
  { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound' },
  { id: 'fs-r', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
  { id: 'sw-r', type: 'sidewalk', width: 8 },
]
const smallPlan: SiteConfig = {
  kind: 'site',
  kit: transitTop,
  size: [300, 176],
  streets: [{ id: 'n', along: 'y', at: 220, to: 49, segments: upDown(crossStreet) }, { id: 's', along: 'y', at: 220, from: 62, segments: upDown(crossStreet) }],
  areas: [
    area('ta', 'track', [0, 49, 300, 13]),
    area('tx', 'track', [218, 49, 46, 13], { label: 'Track on a bridge over the street', rank: 1 }),
    area('sp', 'walk', [0, 62, 210, 12], { warning: ['up'], label: 'Platform', rank: 1 }),
    area('rp', 'walk', [60, 74, 160, 46], { label: 'Gentle slope, no steps', rank: 2 }),
    area('dp', 'building', [90, 120, 70, 22], { label: 'Old depot, now a waiting room', rank: 1, doors: [{ at: [125, 120], width: 8 }, { at: [125, 142], width: 8 }] }),
    area('fr', 'plaza', [60, 142, 160, 34]),
    area('h1', 'building', [6, 130, 44, 34], { label: 'Shops and homes', rank: 2 }),
    area('h2', 'building', [266, 84, 30, 36]),
    area('h3', 'building', [266, 130, 30, 40]),
    area('h4', 'building', [120, 6, 44, 28]),
    area('h5', 'building', [172, 6, 40, 28]),
    area('h6', 'building', [266, 4, 30, 32]),
  ],
  rows: [{ id: 'rk', type: 'rack', at: [172, 108], count: 5, facing: 'down', label: 'Bike racks', rank: 1 }],
  things: [
    { id: 't1', type: 'train', stock: 'intercity', cars: 2, at: [110, 56.7], facing: 'right', label: 'Intercity train', rank: 1 },
    { id: 'sh', type: 'shelter', at: [150, 71.3], size: 14, facing: 'up', label: 'Shelter with seats', rank: 2 },
    { id: 'tr', type: 'tree', size: 20, at: [[28, 98], [76, 98], [76, 158], [190, 160], [70, 20], [30, 24]] },
  ],
  figures: [
    { who: 'walker', at: [60, 69], turn: 180 }, { who: 'wheelchair', at: [118, 96], turn: 180 }, { who: 'cane', at: [120, 69], turn: 180 }, { who: 'adult-child', at: [150, 92], turn: 180 }, { who: 'walker', at: [140, 160], turn: 90 },
  ],
  spans: [{ id: 'spw', from: [24, 62], to: [24, 74], label: 'Width', rank: 1 }],
}

const edgePlan: SiteConfig = {
  kind: 'site',
  kit: transitTop,
  size: [W, 222],
  streets: [{ id: 'st', along: 'x', at: 190, segments: [{ id: 'sh-l', type: 'shoulder', width: 4 }, { id: 'ln-l', type: 'travel-lane', width: 12, direction: 'inbound' }, { id: 'ln-r', type: 'travel-lane', width: 12, direction: 'outbound' }, { id: 'sh-r', type: 'shoulder', width: 4 }] }],
  areas: [
    area('ta', 'track', [0, 30, W, 13], { label: 'Track shared with freight', rank: 2 }),
    area('sp', 'walk', [60, 43, 240, 12], { label: 'One low platform', rank: 1 }),
    area('lot', 'paving', [20, 55, 360, 120]),
    area('dw', 'paving', [188, 175, 24, 15]),
  ],
  rows: [
    { id: 'p1', type: 'parking', at: [30, 55], count: 17, facing: 'up', label: 'Parking', rank: 1, full: 0.7 },
    { id: 'p1b', type: 'parking', at: [216, 55], count: 17, facing: 'up', full: 0.6 },
    { id: 'p2', type: 'parking', at: [48, 97], count: 15, facing: 'down', full: 0.6 },
    { id: 'p2b', type: 'parking', at: [216, 97], count: 15, facing: 'down', full: 0.6 },
    { id: 'p3', type: 'parking', at: [48, 115], count: 15, facing: 'up', full: 0.5 },
    { id: 'p3b', type: 'parking', at: [216, 115], count: 15, facing: 'up', full: 0.5 },
    { id: 'p4', type: 'parking', at: [30, 157], count: 17, facing: 'down', full: 0.3 },
    { id: 'p5', type: 'parking', at: [216, 157], count: 17, facing: 'down', full: 0.3 },
  ],
  things: [
    { id: 't1', type: 'train', stock: 'intercity', cars: 2, at: [180, 37.7], facing: 'right' },
    { id: 'sh', type: 'shelter', at: [240, 52], size: 11, facing: 'up', label: 'Small shelter', rank: 2 },
    { id: 'tr', type: 'tree', size: 24, at: [[30, 14], [330, 12], [370, 16]] },
  ],
  figures: [{ who: 'walker', at: [193, 150], turn: 180 }, { who: 'walker-dress', at: [150, 49], turn: 180 }],
  routes: [{ id: 'w', by: 'walk', line: [[200, 188], [200, 51]], label: 'Walk through the parking lot' }],
}

const plan = { big: bigPlan, small: smallPlan }
const side = { big, small }
const bigText = (h: Height) => `A station in the middle of town, with a way in from both sides of the tracks. The tracks are raised, so an underpass joins the two sides at street level, with no steps. It is 14 ft wide with 10 ft of headroom. Elevators and stairs lead up to the platforms. One platform, 16 ft wide, has a track on one side. The middle platform, 30 ft wide, lies between two tracks. ${h === 'high' ? 'The platforms are 48 in above the rail, level with the train floor' : 'The platforms are 15 in above the rail, level with the low doors of two-level trains'}, so everyone rolls or steps straight on. Buses stop on the square, with secure bike parking, accessible drop-off close by, and no large parking lot. The platforms run on past the drawing, 700 ft or more. The streets, buildings and raised height are typical.`
const smallText = (h: Height) => `A small-town stop with one platform, 12 ft wide, beside one track. An old depot holds the waiting room. From its door, a gentle slope leads up to the platform, with no steps. ${h === 'high' ? 'The platform is 48 in above the rail, level with the train floor' : 'The platform is 15 in above the rail, level with the low doors of two-level trains'}, so everyone rolls or steps straight on. A street passes under the track beside the station, so nobody crosses the tracks at street level. There is a shelter with seats, a light and bike racks near the platform. Homes and shops stand right around the station, not a parking lot. The platform runs on past the drawing, long enough for the whole train. The building sizes, slope and street are typical.`

const data: ViewerData = {
  id: 'FAC-ITS-12',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [
    { id: 'size', label: 'Station', options: [{ id: 'big', label: 'City station' }, { id: 'small', label: 'Small-town stop' }] },
    { id: 'height', label: 'Platform', view: 'side', options: [{ id: 'high', label: 'High, 48 in' }, { id: 'low', label: 'Low, 15 in' }] },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical edge-of-town stop',
      description: 'A typical stop at the edge of town, not a standard. A large parking lot fills the space between the road and the platform, so nearly everyone arrives by car. There is no sidewalk, and anyone on foot walks through the lot, among moving cars. No homes, shops or buses are close by. The one platform is low, 8 in above the rail, beside a track that freight trains also use. Many freight railroads refuse anything higher beside track they own. The train floor is higher than the platform, so people step up to board, and someone in a wheelchair needs a lift or a ramp. A small shelter is the only cover. The lot, road and platform sizes are typical.',
      cite: [13],
      config: edgePlan,
      cutaway: edgeSide,
    },
    ...(['big', 'small'] as const).flatMap(size => (['high', 'low'] as const).map(height => ({
      id: 'commonway' as const,
      when: { size, height },
      description: size === 'big' ? bigText(height) : smallText(height),
      cite: size === 'big' ? [5, 8, 13] : [8, 13],
      config: plan[size],
      cutaway: side[size](height),
    }))),
  ],
}

export default data
