import type { SiteArea, SiteConfig, SiteStreet } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Intercity Bus Station, FAC-IBS-14. Citation numbers are this page's References.
//
// Sourced or decided:
//   beside the train station and the local buses, step-free, within the 500 ft
//   target on Transit Hub (docs/decisions.md; this page); boarding area 8 ft
//   deep from the curb and 5 ft along it [5]; shelter, seats, light, a sign with
//   times and a phone number, and a toilet open whenever buses are scheduled, in
//   the station or a business close by; waiting room, bays off the moving lanes,
//   layover space, drop-off and bike parking (this page, Commonway's own list).
//   The station's street is Default Collector (col-def-01).
// TYPICAL, not sourced: every building and its size, the 70 ft sawtooth bays and
//   8 ft walkway (carried over from fac-ths-03), the layover and drop-off lanes,
//   the curbside stop's street, and the whole "Sign on a pole" street.

type B = [number, number, number, number]
const area = (id: string, type: SiteArea['type'], box: B, more: Partial<SiteArea> = {}): SiteArea => ({ id, type, box, ...more })

// ---- A station beside the train.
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

const station: SiteConfig = {
  kind: 'site',
  size: [420, 226],
  streets: [street([
    { id: 'bus-out', type: 'driveway', at: 15, length: 26, side: 'left' },
    { id: 'bus-in', type: 'driveway', at: 277, length: 26, side: 'left' },
    { id: 'drop-out', type: 'driveway', at: 391, length: 14, side: 'left' },
    { id: 'drop-in', type: 'driveway', at: 411, length: 14, side: 'left' },
  ])],
  areas: [
    area('track', 'track', [0, 0, 420, 30], { tracks: 2 }),
    area('plat', 'walk', [20, 30, 356, 14], { warning: ['up'], }),
    { id: 'bus', type: 'paving', points: [[2, 96], [290, 96], [290, 172], [264, 172], [264, 134], [28, 134], [28, 172], [2, 172]] },
    { id: 'loop', type: 'paving', points: [[384, 92], [418, 92], [418, 172], [404, 172], [404, 106], [398, 106], [398, 172], [384, 172]] },
    area('court', 'plaza', [10, 44, 286, 36]),
    area('front', 'plaza', [290, 86, 94, 86]),
    area('wait', 'room', [30, 44, 106, 27], { label: 'Waiting room', rank: 1, doors: [{ at: [62, 71], width: 8 }, { at: [112, 71], width: 8 }, { at: [136, 57], width: 6 }] }),
    area('wc', 'room', [146, 44, 34, 27], { label: 'Toilets', rank: 1, doors: [{ at: [146, 57], width: 5 }] }),
    area('hall', 'building', [296, 44, 52, 42], { label: 'Train station', rank: 1, doors: [{ at: [322, 86], width: 12 }, { at: [296, 74], width: 8 }] }),
    area('bikes', 'room', [352, 46, 28, 36], { label: 'Secure bike parking', rank: 2, doors: [{ at: [366, 82], width: 6 }] }),
    area('green', 'planting', [34, 138, 224, 30], { radius: 6 }),
    area('lay', 'marked', [120, 123, 104, 10], { label: 'Layover space', rank: 2 }),
    area('drop', 'marked', [385, 108, 9, 56], { label: 'Drop-off and taxis', rank: 1 }),
  ],
  rows: [
    { id: 'bays', type: 'sawtooth', at: [10, 80], count: 2, facing: 'up', label: 'Intercity bus bays', rank: 1, full: [0, 1] },
    { id: 'local', type: 'sawtooth', at: [150, 80], count: 2, facing: 'up', label: 'Local bus bays', rank: 1, full: [1] },
    { id: 'tier', type: 'two-tier', at: [354, 48], count: 16, facing: 'up' },
    { id: 'tier2', type: 'two-tier', at: [354, 65], count: 8, facing: 'down' },
  ],
  things: [
    { id: 'seats', type: 'bench', at: [[42, 50], [54, 50], [78, 50], [90, 50], [102, 50]], facing: 'down' },
    { id: 'seats2', type: 'bench', at: [[78, 63], [90, 63]], facing: 'up' },
    { id: 'sh', type: 'shelter', at: [[200, 66], [255, 66]], size: 16, facing: 'down' },
    { id: 'tr', type: 'tree', size: 22, at: [[52, 153], [84, 153], [116, 153], [148, 153], [180, 153], [212, 153], [244, 153]] },
    { id: 'tr2', type: 'tree', size: 20, at: [[304, 120], [304, 148], [360, 120], [360, 148]] },
  ],
  figures: [
    { who: 'train', at: [150, 22], turn: 90 },
    { who: 'train', at: [244, 22], turn: 90 },
    { who: 'bus', at: [174, 128], turn: 90 },
    { who: 'walker', at: [54, 53], seated: true },
    { who: 'walker-dress', at: [102, 53], seated: true },
    { who: 'wheelchair', at: [112, 62], turn: 0 },
    { who: 'adult-child', at: [66, 76], turn: 90 },
    { who: 'cane', at: [128, 76], turn: 270 },
    { who: 'walker', at: [240, 38], turn: 90 },
    { who: 'stroller', at: [330, 112], turn: 180 },
    { who: 'sedan', at: [389.5, 122], turn: 0 },
  ],
  routes: [
    { id: 'far', by: 'walk', line: [[24, 76], [250, 76], [295, 75]], label: 'Farthest intercity bay to the train', measure: true },
    { id: 'near', by: 'walk', line: [[322, 176], [322, 87]], label: 'Sidewalk to the station' },
  ],
}

// ---- The least that works: a curbside stop on a main street, 130 ft of it.
const W = 130
const minimum: SiteConfig = {
  kind: 'site',
  size: [W, 82],
  ground: 'walk',
  streets: [{
    id: 'st',
    along: 'x',
    at: 32,
    cast: 'none',
    segments: [
      { id: 'sw', type: 'sidewalk', width: 10 },
      { id: 'bay', type: 'parking', width: 10, direction: 'inbound', marking: 'none' },
      { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
      { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
      { id: 'sw2', type: 'sidewalk', width: 10 },
    ],
  }],
  areas: [
    area('cafe', 'building', [70, 0, 60, 20], { label: 'Cafe with a public toilet', rank: 1, doors: [{ at: [84, 20] }] }),
    area('bld', 'building', [0, 0, 64, 20]),
    area('sh', 'canopy', [42, 22, 24, 7], { label: 'Shelter and seats', rank: 1 }),
    area('back', 'room', [42, 22, 24, 0.3]),
    area('board', 'marked', [14.5, 34, 5, 8], { label: 'Boarding area', rank: 1 }),
  ],
  things: [
    { id: 'seat', type: 'bench', at: [[47, 24], [54, 24]], facing: 'down' },
    { id: 'sign', type: 'sign', at: [28, 40], label: 'Sign with times', rank: 1 },
    { id: 'light', type: 'street-light', at: [68, 40], facing: 'up', label: 'Light', pool: 22, rank: 2 },
    { id: 'rack', type: 'bin', at: [70, 26] },
  ],
  figures: [
    { who: 'bus', at: [35, 47.1], turn: 90 },
    { who: 'sedan', at: [96, 57], turn: 90 },
    { who: 'suv', at: [60, 67], turn: 270 },
    { who: 'walker', at: [47, 25.6], seated: true },
    { who: 'wheelchair', at: [62, 26] },
    { who: 'walker-dress', at: [17, 37], turn: 0 },
    { who: 'adult-child', at: [84, 27], turn: 90 },
    { who: 'cane', at: [104, 77], turn: 270 },
  ],
  routes: [{ id: 'wc', by: 'walk', line: [[62, 32], [84, 32], [84, 20.6]], label: 'To the toilet' }],
  spans: [
    { id: 'deep', from: [21.5, 34], to: [21.5, 42], rank: 1 },
    { id: 'along', from: [14.5, 32.6], to: [19.5, 32.6], rank: 1 },
  ],
}

// ---- What many towns have now.
const pole: SiteConfig = {
  kind: 'site',
  size: [W, 90],
  streets: [{
    id: 'st',
    along: 'x',
    at: 35,
    cast: 'none',
    segments: [
      { id: 'sw', type: 'sidewalk', width: 5 },
      { id: 'l0', type: 'travel-lane', width: 11, direction: 'inbound' },
      { id: 'l1', type: 'travel-lane', width: 11, direction: 'inbound' },
      { id: 'l2', type: 'travel-lane', width: 11, direction: 'outbound' },
      { id: 'l3', type: 'travel-lane', width: 11, direction: 'outbound' },
      { id: 'sw2', type: 'sidewalk', width: 6 },
    ],
  }],
  areas: [area('lot', 'paving', [0, 0, W, 30], { label: 'Parking lot', rank: 2 })],
  rows: [{ id: 'cars', type: 'parking', at: [6, 0], count: 13, facing: 'up', full: [1, 2, 5, 8, 9, 11] }],
  things: [{ id: 'sign', type: 'sign', at: [11, 33], label: 'Sign on a pole', rank: 1 }],
  figures: [
    { who: 'bus', at: [35, 45.3], turn: 90 },
    { who: 'sedan', at: [90, 45.5], turn: 90 },
    { who: 'suv', at: [112, 56.5], turn: 90 },
    { who: 'sedan', at: [56, 67.5], turn: 270 },
    { who: 'sedan', at: [24, 78.5], turn: 270 },
    { who: 'walker', at: [17, 37.5] },
    { who: 'walker-dress', at: [24, 37.5], turn: 90 },
    { who: 'cane', at: [31, 37.5], turn: 90 },
    { who: 'adult-child', at: [39, 37.5], turn: 90 },
  ],
}

const data: ViewerData = {
  id: 'FAC-IBS-14',
  views: [{ id: 'plan', label: 'Top down', kind: 'site-plan' }],
  facets: [{
    id: 'build',
    label: 'What gets built',
    default: 'station',
    options: [{ id: 'station', label: 'A station' }, { id: 'curb', label: 'Curbside, the minimum' }],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Sign on a pole',
      shortLabel: 'Pole only',
      description: 'A typical bad stop, shown as an example and not as anyone\'s standard. An intercity bus stops in the travel lane of a four-lane road, in front of a parking lot. The only thing marking the stop is a sign on a pole. There is no shelter, seat, toilet or light, and nothing to say when the next bus comes. People wait on a 5 ft sidewalk right beside traffic, and boarding takes up all of it. There is no train or local bus to change to. When a bus company\'s old station closes, its buses can end up somewhere like this. The street\'s widths are typical.',
      cite: [2],
      config: pole,
    },
    {
      id: 'commonway',
      when: { build: 'station' },
      description: 'An intercity bus station that shares a site with a train station and local buses. Two intercity bays and two local bays line one walkway, off the street\'s moving lanes. Behind the intercity bays is a heated or cooled waiting room with seats, open for every scheduled bus, and toilets beside it. Here its roof is left off so you can see inside. From the farthest intercity bay, a rider walks to the train station without a step or a road to cross, well within the 500 ft target. Buses have layover space across from the bays. Drop-off, taxis and secure bike parking are close to the train station\'s door. The building sizes and the layout are typical, not rules.',
      config: station,
    },
    {
      id: 'commonway',
      when: { build: 'curb' },
      description: 'The least the Commonway System asks for where a station building isn\'t possible: a good curbside stop in the town\'s walkable center. The intercity bus pulls in at the curb, out of the moving lane. At its front door is a level boarding area, 8 ft deep from the curb and 5 ft along it, joined to the sidewalk. A shelter with seats stands at the back of the sidewalk, with room for a wheelchair. A sign gives the bus lines, the times and a phone number, and a light covers the stop. The cafe a few doors along has a public toilet, open whenever buses are scheduled. The street, the shelter\'s size and the cafe are only examples.',
      cite: [5],
      config: minimum,
    },
  ],
}

export default data
