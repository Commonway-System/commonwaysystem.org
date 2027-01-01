import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import { transitTop } from '$lib/viewer/site/transit'
import type { Box, P, SiteArea, SiteConfig, SiteFigure, SiteStreet } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Airport Access, FAC-APA-21. Citation numbers are this page's own References.
//
// Sourced or decided, all from the page: a station in or beside the terminal,
//   reached on foot [1]; step-free from train or bus to check-in [3]; the curb
//   order, public buses first, then shared vans and shuttles, then taxis and
//   app rides, then private cars (the Commonway System's own); accessible
//   drop-off close to the door; a sidewalk, a protected bike lane and secure
//   bike parking at the terminal. The bike lanes are 7 ft (docs/decisions.md).
// TYPICAL, not sourced: every other size, the one-way roads, the number of
//   lanes and doors, one bike lane in and one out, and the whole typical
//   version. Runways and airfields are not part of the page.

const W = 400
const H = 232
const [L, R] = [84, 326]
const WALK_X = 205
/** The four curbs' roadways: top edge and width. */
const ROAD: [number, number][] = [[108, 22], [138, 19], [165, 19], [192, 19]]

const NAMES = {
  good: ['First: buses', 'Second: shuttles', 'Third: taxis', 'Last: private cars'],
  poor: ['Private cars', 'Taxis, app rides', 'Hotel and parking shuttles', 'City bus'],
}
const aisles = (good: boolean): SiteStreet[] => ROAD.map(([at, width], i) => {
  const bus = good && i === 0
  const near = bus ? 11 : i ? 8 : 11
  return {
    id: `r${i}`,
    along: 'x',
    at,
    from: L,
    to: R,
    cast: 'none',
    features: [{ id: 'x', type: good ? 'raised-crosswalk' : 'crosswalk', at: WALK_X, length: 12 }],
    segments: [
      { id: 'stop', type: bus ? 'transit-lane' : 'travel-lane', width: near, direction: 'inbound', label: NAMES[good ? 'good' : 'poor'][i] },
      { id: 'pass', type: bus ? 'transit-lane' : 'travel-lane', width: width - near, direction: 'inbound' },
    ] satisfies Segment[],
  }
})
const paths: SiteStreet[] = ([['in', 362, 'inbound'], ['out', 33, 'outbound']] as const).map(([id, at, direction]) => {
  const list: Segment[] = [
    { id: 'bk', type: 'protected-bike-lane', width: 7, direction, level: 'intermediate' },
    { id: 'sw', type: 'sidewalk', width: 8, people: id === 'in' ? ['walker', 'walker-dress'] : ['adult-child', 'walker'] },
  ]
  return { id, along: 'y', at, from: 108, to: H, segments: id === 'in' ? list : list.reverse() }
})

const area = (id: string, type: SiteArea['type'], box: Box, more: Partial<SiteArea> = {}): SiteArea => ({ id, type, box, ...more })
const west = (who: SiteFigure['who'], ...at: P[]): SiteFigure[] => at.map(q => ({ who, at: q, turn: 90 }))

const site = (good: boolean): SiteConfig => ({
  kind: 'site',
  kit: transitTop,
  size: [W, H],
  streets: [...aisles(good), ...(good ? paths : [])],
  areas: [
    area('way-in', 'paving', [R, 108, 26, H - 108]),
    area('way-out', 'paving', [58, 108, 26, H - 108]),
    ...(good
      ? [
          area('tracks', 'track', [0, 0, W, 28], { tracks: 2 }),
          area('plat', 'walk', [60, 28, 292, 16], { warning: ['up'], label: 'Train platform', rank: 1 }),
          area('bikes', 'room', [360, 60, 30, 30], { label: 'Secure bike parking', rank: 3, doors: [{ at: [370, 90], width: 6 }] }),
        ]
      : []),
    area('term', 'building', [60, 44, 292, 46], { label: 'Terminal', rank: 2, doors: [...(good ? [{ at: [WALK_X, 44] as P, width: 14 }] : []), { at: [WALK_X, 90], width: 14 }, { at: [310, 90], width: 8 }] }),
    good
      // The front walk steps back round the accessible bay.
      ? { id: 'front', type: 'plaza', points: [[33, 90], [380, 90], [380, 108], [326, 108], [326, 99], [294, 99], [294, 108], [33, 108]] }
      : area('front', 'plaza', [58, 90, 294, 18]),
    ...([[130, 8], [157, 8], [184, 8]] as const).map(([y, h], i) => area(`is${i}`, 'walk', [L, y, R - L, h])),
    ...(good ? [area('bay', 'paving', [294, 99, 32, 10]), area('acc', 'marked', [294, 99.5, 8, 8.5], { label: 'Accessible drop-off', rank: 1 })] : []),
    ...(good ? [area('green', 'planting', [L, 211, R - L, H - 211])] : [area('lot', 'paving', [L, 211, R - L, H - 211])]),
  ],
  rows: good
    ? [{ id: 'tier', type: 'two-tier', at: [363, 63], count: 16, facing: 'up' }]
    : [{ id: 'lot-row', type: 'parking', at: [L + 4, 213], count: 26, facing: 'down', label: 'Parking', rank: 2 }],
  things: [
    { id: 'vans', type: 'van', facing: 'left', at: good ? [[118, 142], [146, 142], [246, 142]] : [[130, 169], [256, 169]] },
    { id: 'tr', type: 'tree', size: 18, at: good ? [[100, 222], [130, 222], [160, 222], [190, 222], [220, 222], [250, 222], [280, 222], [310, 222], [14, 60], [18, 120], [16, 160], [18, 205], [388, 130], [390, 170], [388, 210]] : [[30, 30], [70, 20], [112, 26], [156, 20], [204, 26], [250, 20], [300, 26], [344, 20], [24, 80], [30, 130], [26, 180], [32, 216], [376, 60], [380, 110], [374, 160], [380, 208]] },
    { id: 'sh', type: 'shelter', size: 14, facing: 'down', at: good ? [[132, 100], [254, 100]] : [[120, 188]] },
    { id: 'bn', type: 'bench', facing: 'down', at: good ? [[160, 100], [276, 100]] : [[150, 101], [260, 101]] },
  ],
  figures: good
    ? [
        { who: 'train', at: [150, 21.5], turn: 90 }, { who: 'train', at: [244, 21.5], turn: 90 },
        ...west('bus', [132, 113.5], [254, 113.5]),
        ...west('sedan', [112, 169], [136, 169], [160, 169], [240, 169], [266, 169]),
        ...west('sedan', [128, 196], [250, 196], [290, 205.5]),
        ...west('sedan', [314, 103.5]), { who: 'cyclist', at: [365.5, 170], turn: 180 }, { who: 'cyclist', at: [44.5, 150] },
        { who: 'wheelchair', at: [286, 96], turn: 90 }, { who: 'cane', at: [182, 97], turn: 270 }, { who: 'adult-child', at: [205, 134], turn: 180 }, { who: 'walker', at: [202, 161], turn: 180 }, { who: 'walker-dress', at: [208, 188], turn: 180 }, { who: 'walker', at: [110, 38], turn: 270 }, { who: 'wheelchair', at: [250, 39], turn: 90 },
      ]
    : [
        ...west('sedan', [110, 113.5], [134, 113.5], [158, 113.5], [236, 113.5], [290, 113.5]), ...west('suv', [262, 113.5], [180, 124.5]),
        ...west('sedan', [120, 142], [146, 142], [246, 142]),
        ...west('bus', [122, 196]),
        { who: 'wheelchair', at: [205, 134], turn: 180 }, { who: 'walker', at: [202, 161], turn: 180 }, { who: 'adult-child', at: [208, 188], turn: 180 }, { who: 'walker-dress', at: [170, 97], turn: 270 }, { who: 'walker', at: [240, 97], turn: 90 },
      ],
  routes: good
    ? [
        { id: 'bus', by: 'walk', line: [[140, 105], [WALK_X, 105], [WALK_X, 90]], label: 'City bus to the door', measure: true },
        { id: 'bike', by: 'bike', line: [[365.5, 230], [365.5, 110], [370, 92]], label: 'Bike lane to the door' },
      ]
    : [{ id: 'bus', by: 'walk', line: [[130, 189.5], [WALK_X, 189.5], [WALK_X, 90]], label: 'City bus to the door', measure: true }],
  spans: [],
})

const front = (good: boolean): CutawayConfig => ({
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    ...(good
      ? [{ id: 'tr', type: 'track' as const, width: 14, z: -2.5, label: 'Train' }, { id: 'pl', type: 'platform' as const, width: 16, z: 0.75, warning: 'left' as const, label: 'Platform' }]
      : [{ id: 'gr', type: 'grass' as const, width: 30, z: 0.75, label: 'Lawn' }]),
    { id: 'te', type: 'floor', width: 46, z: 0.75, label: 'Terminal' },
    { id: 'fr', type: 'walk', width: 18, z: 0.75, label: 'Front walk' },
    { id: 'c0', type: 'road', width: 11, z: 0, label: good ? 'First curb: buses' : 'First curb: cars', shortLabel: good ? 'Buses' : 'Cars' },
  ],
  structures: [{ id: 'hall', x: 30, width: 46, z: 0.75, floors: [{ id: 'f', height: 16, use: 'open', label: 'Check-in' }], walls: { left: good ? 'open' : 'solid', right: 'open' }, roof: 'flat' }],
  things: good
    ? [
        { id: 'train', type: 'train', x: 9.35, on: 'tr', floor: 3.25, label: 'Train' },
        { id: 'bus', type: 'bus', x: 98.5, on: 'c0', floor: 0.95, label: 'City bus' },
        { id: 'can', type: 'canopy', x: 85, on: 'fr', size: 14 },
      ]
    : [{ id: 'car', type: 'car', x: 98, on: 'c0', label: 'Private car' }, { id: 'can', type: 'canopy', x: 85, on: 'fr', size: 14 }],
  people: good
    ? [{ who: 'walker', x: 19, on: 'pl', facing: 'right' }, { who: 'wheelchair', x: 26, on: 'pl', facing: 'right' }, { who: 'adult-child', x: 42, on: 'te' }, { who: 'cane', x: 56, on: 'te', facing: 'left' }, { who: 'walker-dress', x: 68, on: 'te', facing: 'left' }, { who: 'wheelchair', x: 83, on: 'fr', facing: 'left' }, { who: 'walker', x: 90, on: 'fr', facing: 'left' }]
    : [{ who: 'adult-child', x: 44, on: 'te' }, { who: 'cane', x: 58, on: 'te', facing: 'left' }, { who: 'walker-dress', x: 82, on: 'fr', facing: 'left' }, { who: 'walker', x: 90, on: 'fr', facing: 'left' }],
  top: 22,
})

const data: ViewerData = {
  id: 'FAC-APA-21',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, cars at the door',
      shortLabel: 'Typical',
      description: 'A typical airport front, not a standard. Private cars have the curb at the terminal door. Taxis and app rides stop at the next curb, then hotel and parking shuttles. The city bus stops at the farthest curb, so its riders cross three roads with their bags to reach check-in. Beyond that is a parking lot. No train comes to the terminal. There is no sidewalk or bike lane from the neighborhoods around it, although many workers live close by. Where the only practical way in is by car, roads fill, large areas go to parking, and people who don’t drive are left out. The layout and every size are typical.',
      config: site(false),
      cutaway: front(false),
    },
    {
      id: 'commonway',
      description: 'The train stops beside the terminal and the city bus stops right at the front door. Both are step-free to check-in, and riders cross no road. The curbs follow the Commonway System’s own order from the door: public buses, then shared vans and shuttles, then taxis and app rides, and private cars last. Accessible drop-off is the exception, in its own bay beside a door. A sidewalk and a 7 ft protected bike lane come in from the neighborhood without crossing the curb roads, and end at the door and at secure bike parking. A second pair leads out on the other side. Raised crosswalks link the outer curbs to the door. The roads are one-way. Apart from the bike lane width, all sizes and the layout are typical.',
      cite: [1, 3],
      config: site(true),
      cutaway: front(true),
    },
  ],
}

export default data
