import type { CutawayConfig, CutawayThing } from '$lib/viewer/cutaway/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import type { Area, NetworkConfig, Way } from '$lib/viewer/network/types'
import type { ViewerData } from '$lib/viewer/types'

// Ferry Route, TRN-FER-04. Citation numbers are this page's own References.
//
// Sourced, all from the page: landings no more than a few minutes' walk from
//   bus and rail stops [1]; cars wait in a holding area (Washington State
//   Ferries [7]); rail cars floated about 4 miles between Jersey City and
//   Brooklyn in 40 minutes, 14 cars to a barge, the load of 56 trucks [19].
//   The Commonway System's own rules: people walking, people with disabilities
//   and people biking board first, apart from cars; car lines stay off town
//   streets; a step-free way aboard at 1:12 or gentler where space allows.
// TYPICAL, not sourced: every boat, landing, bridge and ramp size, the river
//   town and the island, and the whole typical version of each. The harbor map
//   is a sketch: only the length of its crossing follows New York's. The
//   crossing in the side view is drawn far shorter than any real one.

type Kind = 'walk' | 'car' | 'rail'

// ---- Side view
const walk = (good: boolean): CutawayConfig => {
  const long = good ? 50 : 24
  const fx = 42 + long - 6
  return {
    kind: 'cutaway',
    kit: transitSide,
    ground: [
      { id: 'rd', type: good ? 'road' : 'parking', width: 12, z: 0, label: good ? 'Bus stop' : 'Parking', shortLabel: good ? 'Bus' : 'Cars' },
      { id: 'pz', type: 'walk', width: 30, z: 0.5, label: 'Waterfront', shortLabel: 'Shore' },
      { id: 'wt', type: 'water', width: 142, z: -6.5, deep: 11, label: 'River' },
      { id: 'far', type: 'walk', width: 16, z: 0.5, label: 'Far shore', shortLabel: 'Shore' },
    ],
    levels: [{ id: 'fl', kind: 'float', x: fx, z: -3.5, thick: 5, ground: [{ id: 'dk', type: 'floor', width: 24, z: 0, label: 'Floating landing', shortLabel: 'Landing' }] }],
    links: [{ id: 'gw', kind: 'gangway', from: { on: 'pz', x: 41.5 }, to: { on: 'fl/dk', x: 41.5 + long }, label: 'Gangway' }],
    slopes: [{ id: 's', on: 'gw', label: 'Gangway slope', rank: 1 }],
    things: [
      { id: 'v', type: 'ferry', x: fx + 24.5 + 30, on: 'wt', length: 60, floor: 3, label: 'Walk and bike ferry' },
      { id: 'tr', type: 'tree', x: 194, on: 'far', size: 20 },
      ...(good
        ? [{ id: 'bus', type: 'bus', x: 6.5, on: 'rd' }, { id: 'sh', type: 'shelter', x: 18, on: 'pz', facing: 'left' }, { id: 'bk', type: 'bike-rack', x: 28, on: 'pz', label: 'Bike parking' }]
        : [{ id: 'car', type: 'car', x: 6.5, on: 'rd' }]) as CutawayThing[],
    ],
    people: good
      ? [
          { who: 'walker', x: 36, on: 'pz', facing: 'right' },
          { who: 'wheelchair', x: fx + 11, on: 'fl/dk', facing: 'right' },
          { who: 'adult-child', x: fx + 18, on: 'fl/dk' },
          { who: 'walker-dress', x: fx + 24.5 + 50, on: 'v', facing: 'right' },
          { who: 'cane', x: 188, on: 'far', facing: 'left' },
        ]
      : [{ who: 'wheelchair', x: 34, on: 'pz', facing: 'right' }, { who: 'walker', x: fx + 16, on: 'fl/dk', facing: 'right' }],
  }
}
const car = (good: boolean): CutawayConfig => ({
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 'ap', type: 'road', width: 76, z: 7, label: good ? 'Cars wait off the street' : 'Cars wait on the town street', shortLabel: 'Waiting cars' },
    { id: 'wt', type: 'water', width: 146, z: 0, deep: 15, label: 'Water' },
  ],
  levels: good ? [{ id: 'wb', kind: 'bridge', x: 2, z: 25.5, thick: 1.5, piers: [72], ground: [{ id: 'w0', type: 'walk', width: 10, z: 0 }, { id: 'wd', type: 'walk', width: 108, z: 0, handrail: true, label: 'Walkway over the cars', shortLabel: 'Walkway' }] }] : [],
  links: [
    { id: 'rp', kind: 'ramp', from: { on: 'ap', x: 75 }, to: { on: 'v', x: 97 }, label: 'Car ramp' },
    ...good ? [{ id: 'el', kind: 'elevator' as const, x: 8, width: 7, stops: ['ap', 'wb/w0'], doors: 'left' as const, label: 'Elevator' }] : [],
  ],
  things: [
    { id: 'v', type: 'car-ferry', x: 156, on: 'wt', length: 122, label: 'Car ferry' },
    ...[24, 43, 62].map((x, i) => ({ id: `c${i}`, type: 'car' as const, side: true, x, on: 'ap' })),
    ...good ? [] : [{ id: 'c3', type: 'car' as const, side: true, x: 8, on: 'ap' }],
  ],
  people: good
    ? [{ who: 'wheelchair', x: 2.5, on: 'ap', facing: 'right' }, { who: 'walker', x: 30, on: 'wb/wd', facing: 'right' }, { who: 'adult-child', x: 52, on: 'wb/wd' }, { who: 'stroller', x: 84, on: 'wb/wd' }]
    : [{ who: 'walker', x: 71, on: 'ap', facing: 'right' }, { who: 'wheelchair', x: 99.5, on: 'v', facing: 'right' }],
})
const rail = (good: boolean): CutawayConfig => ({
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 'ap', type: 'track', along: true, width: 62, z: 7, label: 'Rail yard' },
    { id: 'wt', type: 'water', width: 148, z: 0, deep: 15, label: 'Harbor' },
  ],
  levels: good ? [] : [{ id: 'hb', kind: 'bridge', x: 0, z: 31, thick: 5, piers: [75, 150], ground: [{ id: 'rd', type: 'road', width: 210, z: 0, label: 'Highway bridge' }] }],
  links: good ? [{ id: 'rp', kind: 'ramp', from: { on: 'ap', x: 61 }, to: { on: 'v', x: 82 }, label: 'Float bridge' }] : [],
  things: good
    ? [{ id: 'v', type: 'barge', x: 143, on: 'wt', length: 124, label: 'Barge with freight cars' }, { id: 'rc', type: 'train', stock: 'boxcar', side: true, x: 30, on: 'ap', label: 'Freight car' }]
    : [{ id: 'rc', type: 'train', stock: 'boxcar', side: true, x: 30, on: 'ap', label: 'Freight car' }, ...[24, 64, 104, 144, 184].map((x, i) => ({ id: `t${i}`, type: 'box-truck' as const, x, on: 'hb/rd', ...i === 2 ? { label: 'Trucks' } : {} }))],
})

// ---- Map
const mi = 5280
type Pts = [number, number][]
const at = (pts: Pts): Pts => pts.map(([x, y]) => [x * mi, y * mi])
const way = (id: string, kind: Way['kind'], pts: Pts, more: Partial<Way> = {}): Way => ({ id, kind, points: at(pts), ...more })
const land = (id: string, kind: Area['kind'], pts: Pts, more: Partial<Area> = {}): Area => ({ id, kind, points: at(pts), ...more })

const river = (good: boolean): NetworkConfig => ({
  kind: 'network',
  size: [1.5 * mi, mi],
  areas: [land('rv', 'water', [[-0.1, 0.4], [0.5, 0.38], [1, 0.42], [1.6, 0.4], [1.6, 0.62], [1, 0.64], [0.5, 0.6], [-0.1, 0.62]], { curve: true, label: 'River' })],
  ways: [
    way('rail', 'train', [[-0.1, 0.9], [1.6, 0.9]], { label: 'Railroad' }),
    way('front', 'collector', [[-0.1, 0.72], [1.6, 0.72]], { label: 'Waterfront street', transit: good }),
    way('north', 'collector', [[-0.1, 0.24], [1.6, 0.24]], { transit: good }),
    way('br', 'arterial', [[1.36, -0.1], [1.36, 1.1]], { label: 'Highway bridge', under: ['rail'] }),
    ...[0.15, 0.4, 0.65, 0.9, 1.13].map((x, i) => way(`n${i}`, 'local', [[x, -0.1], [x, 0.24]])),
    ...[0.15, 0.4, 0.9, 1.13].map((x, i) => way(`s${i}`, 'local', [[x, 0.72], [x, 0.85]])),
    way('st', 'local', [[0.65, 0.72], [0.65, 0.88]]),
    ...good ? [way('p1', 'path', [[0.65, 0.72], [0.65, 0.62]]), way('p2', 'path', [[0.65, 0.24], [0.65, 0.39]])] : [way('p1', 'path', [[0.13, 0.72], [0.13, 0.62]]), way('p2', 'path', [[0.13, 0.24], [0.13, 0.39]])],
    way('f', 'ferry', good ? [[0.65, 0.61], [0.65, 0.4]] : [[0.13, 0.61], [0.13, 0.41]], { label: 'Ferry' }),
  ],
  stops: [
    { id: 'tr', at: [0.65 * mi, 0.9 * mi], label: 'Train station' },
    { id: 'a', at: good ? [0.65 * mi, 0.61 * mi] : [0.13 * mi, 0.61 * mi], label: 'South landing', kind: good ? 'transfer' : 'stop' },
    { id: 'b', at: good ? [0.65 * mi, 0.4 * mi] : [0.13 * mi, 0.41 * mi], label: 'North landing', kind: good ? 'transfer' : 'stop' },
  ],
})
const island = (good: boolean): NetworkConfig => ({
  kind: 'network',
  size: [6 * mi, 4 * mi],
  buildings: 'none',
  legend: { town: 'Town', ...good ? { square: 'Cars wait here' } : {} },
  areas: [
    land('sea', 'water', [[-1, -1], [7, -1], [7, 5], [-1, 5]], { label: 'Sound' }),
    land('main', 'land', [[-1, -1], [1.7, -0.6], [2, 0.9], [1.9, 2], [2.1, 3.1], [1.6, 5], [-1, 5]], { curve: true }),
    land('isle', 'land', [[4.2, 1.9], [4.6, 1], [5.4, 0.9], [5.8, 2], [5.3, 3.2], [4.5, 3]], { curve: true, label: 'Island' }),
    land('tn', 'town', [[0.7, 1.3], [1.75, 1.3], [1.75, 2.6], [0.7, 2.6]], good ? { label: 'Town' } : {}),
    land('vl', 'town', [[4.75, 1.15], [5.4, 1.15], [5.4, 1.65], [4.75, 1.65]]),
    ...good ? [land('hold', 'square', [[1.15, 3], [1.8, 3], [1.8, 3.4], [1.15, 3.4]], { label: 'Cars wait here' })] : [],
  ],
  ways: [
    way('hwy', 'arterial', [[0.3, -1], [0.3, 5]], { label: 'Highway' }),
    good ? way('acc', 'collector', [[0.3, 2.92], [1.95, 2.92]], { label: 'Ferry road' }) : way('acc', 'collector', [[0.3, 1.95], [1.9, 1.95]], { label: 'Main street, full of cars' }),
    way('f', 'ferry', good ? [[1.98, 2.92], [3.2, 2.5], [4.25, 2.12]] : [[1.93, 1.95], [4.25, 2.12]], { curve: true, label: 'Car ferry' }),
  ],
  stops: [
    { id: 'a', at: good ? [1.98 * mi, 2.92 * mi] : [1.93 * mi, 1.95 * mi], label: 'Ferry terminal' },
    { id: 'b', at: [4.25 * mi, 2.12 * mi], label: 'Island dock' },
  ],
})
const harbor = (good: boolean): NetworkConfig => ({
  kind: 'network',
  size: [9 * mi, 6 * mi],
  buildings: 'none',
  areas: [
    land('bay', 'water', [[-1, -1], [10, -1], [10, 7], [-1, 7]], { label: 'Harbor' }),
    land('west', 'land', [[-1, -1], [3.2, -1], [2.9, 1], [2.4, 2.6], [2.2, 4], [1.4, 5.2], [1, 7], [-1, 7]], { curve: true }),
    land('east', 'land', [[10, -1], [4.3, -1], [4.6, 1], [5.8, 2.4], [6.3, 4], [7.4, 5.2], [7.8, 7], [10, 7]], { curve: true }),
  ],
  ways: [
    way('rw', 'train', [[-0.5, 3.1], [2.28, 3.4]], { label: 'Railroad' }),
    way('re', 'train', [[6.15, 3.7], [9.5, 3.1]], { label: 'Railroad' }),
    way('hw', 'freeway', [[0.9, 7], [0.9, 1.6], [2, 0.5], [6.2, 0.5], [7.9, 1.6], [7.9, 7]], { curve: true, label: 'Highway and bridge', under: ['rw', 're'] }),
    ...good ? [way('f', 'ferry', [[2.28, 3.4], [6.25, 3.7]], { label: 'Rail barge' })] : [],
  ],
  stops: [{ id: 'yw', at: [2.28 * mi, 3.4 * mi], label: 'West yard' }, { id: 'ye', at: [6.15 * mi, 3.7 * mi], label: 'East yard' }],
  times: good ? [{ id: 't', from: 'yw', to: 'ye', text: '40 min' }] : [],
})

const SHORT = 'The side view draws the crossing far shorter than a real one.'
const TEXT: Record<Kind, [string, string, number[] | undefined]> = {
  walk: [
    `A typical small ferry, not a standard. It crosses a river, but its landings are far from the train station, and no bus meets it. On the map, riders who step off still have a long walk along the waterfront street. In the side view, parking sits by the water instead of a bus stop. A short, steep gangway leads down to the floating landing, falling 1 ft in every 6 ft, which is too steep for many people using wheelchairs. There is nowhere to lock a bike. The town and every size are made up to show the idea. ${SHORT}`,
    `A small ferry carries people on foot and on bikes straight across a river. On the map, it lands a short walk from the train station, and buses run along both shores, so the boat is one link in a longer trip. The nearest bridge is a highway far along the river. In the side view, a bus stop and bike parking stand by the water. A long gangway slopes gently, about 1 ft down in 12 ft, to a floating landing level with the boat, so wheelchairs and strollers roll on. No cars are carried. The town and every size are made up to show the idea. ${SHORT}`,
    [1],
  ],
  car: [
    `A typical car ferry, not a standard. It links a town to an island with no bridge. On the map, the road to the boat is the town's main street, and it fills with waiting cars. In the side view, cars line up to the water's edge, and there is one way aboard. People on foot and in wheelchairs go up the same ramp as the cars, with nothing between them. The town, the island and every size are made up to show the idea. ${SHORT}`,
    `A car ferry links a town to an island with no bridge. On the map, a separate ferry road leads to a waiting area at the edge of town, so lines of cars stay off the main street. In the side view, cars wait on shore and drive onto the lower deck by a ramp. People on foot take an elevator to a walkway above the cars and step onto the upper deck. They board first, and never share the ramp. Each sailing holds only so many cars, so a car ferry suits some places and not others. The town, the island and every size are made up to show the idea. ${SHORT}`,
    [7],
  ],
  rail: [
    `A harbor lies between two railroads, and no barge joins them. Freight that arrives by rail is moved to trucks, which take a highway and a bridge the long way round. In the side view, a freight car stands in the yard by the water while trucks cross a high bridge behind it. In New York Harbor, one barge load of 14 rail cars equals about 56 trucks. The map is a sketch, and the bridge, the yards and every size are typical, not a real place. ${SHORT}`,
    `A barge carries freight cars, not passengers, between two railroads on either side of a harbor. In the side view, freight cars roll from the yard over a hinged float bridge onto tracks on the barge's deck. Two cars fit on the barge drawn here; a real one is much longer. The map follows New York Harbor's figures: about 4 miles and 40 minutes between Jersey City and Brooklyn, with 14 cars on a barge, the load of 56 trucks. Trucks would take the highway and bridge the long way round. The rest of the map is a sketch, and every other size is typical. ${SHORT}`,
    [19],
  ],
}
const SIDE = { walk, car, rail }
const MAP = { walk: river, car: island, rail: harbor }
const BASE: Record<Kind, [string, string]> = { walk: ['Typical small ferry', 'Typical'], car: ['Typical car ferry', 'Typical'], rail: ['Trucks instead', 'Trucks instead'] }

const data: ViewerData = {
  id: 'TRN-FER-04',
  views: [
    { id: 'map', label: 'The route', kind: 'network-map' },
    { id: 'side', label: 'The boat', kind: 'cutaway' },
  ],
  facets: [{ id: 'boat', label: 'Kind of ferry', options: [
    { id: 'walk', label: 'Walk and bike', advice: 'preferred' },
    { id: 'car', label: 'Cars' },
    { id: 'rail', label: 'Rail freight' },
  ] }],
  configs: (['walk', 'car', 'rail'] as const).flatMap(k => [
    { id: 'baseline' as const, label: BASE[k][0], shortLabel: BASE[k][1], when: { boat: k }, description: TEXT[k][0], ...k === 'rail' ? { cite: [19] } : {}, cutaway: SIDE[k](false), config: MAP[k](false) },
    { id: 'commonway' as const, when: { boat: k }, description: TEXT[k][1], cite: TEXT[k][2], cutaway: SIDE[k](true), config: MAP[k](true) },
  ]),
}

export default data
