import type { CutawayConfig, GroundPiece } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import { transitTop } from '$lib/viewer/site/transit'
import { back, dividers, laneCut, on, outline, painted, withBikes } from './_curb-street'

// Neighborhood Delivery Hub, FAC-NDH-17. Citation numbers are this page's References.
// Sourced or decided:
//   indoor or off-street space first, a curb bay only after that, never on
//   walking space or a bike lane (the page); a curbside version about four car
//   spaces long, drawn 80 ft [2]; a full hub 10,000 to 12,500 sq ft [2]; about 3
//   by 10 ft for each cargo bike [3]; lockers outside the clear walking path;
//   cargo bikes ride in the bike lane; a 7 ft protected bike lane
//   (docs/decisions.md).
// TYPICAL, not sourced: the street (_curb-street.ts), the storefront's size
//   (66 by 27 ft, about 1,800 sq ft, much smaller than a full hub), the shelves,
//   the parcel store at the curb, the number of bikes and lockers, and the
//   "Truck at every door" street.

const WIDE = 110
/** Beside the front wall, doors toward the street. */
const lockers = (x: number): SiteThing => ({ id: 'lock', type: 'parcel-locker', at: [x + 7, 56.75], size: 14, facing: 'up', label: 'Parcel lockers', rank: 1 })

const indoor: SiteConfig = {
  kind: 'site',
  kit: transitTop,
  size: [WIDE, 86],
  ground: 'paving',
  streets: withBikes(3, undefined, [{ id: 'cross', type: 'crosswalk', at: 31, length: 6 }, { id: 'cross2', type: 'crosswalk', at: 79, length: 6 }]),
  areas: [
    { id: 'hub', type: 'room', box: [22, 58, 66, 27], label: 'Hub in an old storefront', rank: 1, doors: [{ at: [31, 58], width: 7 }, { at: [79, 58], width: 7 }] },
    { id: 'n1', type: 'building', box: [0, 58, 21, 28] },
    { id: 'n2', type: 'building', box: [89, 58, 21, 28] },
    ...dividers(3, [[0, 28], [34, 76], [82, WIDE]]),
    ...outline('zone', [24, 28, 40, 8], 'Loading zone'),
  ],
  ramps: [{ id: 'rp', shape: 'straight', at: [31, 46], up: 'down' }, { id: 'rp2', shape: 'straight', at: [79, 46], up: 'down' }],
  things: [lockers(46), { id: 'cb', type: 'cargo-bike', at: [[72, 76], [79, 74], [86, 76]], facing: 'up', label: 'Cargo bikes', rank: 2 }],
  rows: [
    { id: 'sh1', type: 'locker', at: [38, 66], count: 8, pitch: 3, depth: 2.5, facing: 'down', label: 'Parcel shelves', counts: 'shelves' },
    { id: 'sh2', type: 'locker', at: [38, 76], count: 8, pitch: 3, depth: 2.5, facing: 'down', label: 'Parcel shelves', counts: 'shelves' },
  ],
  figures: [
    on('truck', 50, 32), on('sedan', 90, 32), back('suv', 74, 13),
    { who: 'walker', at: [50, 72], turn: 180 }, { who: 'walker-dress', at: [51, 53.5] }, back('wheelchair', 98, 52.5), on('cyclist', 14, 42.5),
    on('walker', 60, 4),
  ],
  routes: [
    { id: 'in', by: 'walk', line: [[36.5, 32], [31, 34], [31, 71], [37, 71]], label: 'Parcels into the hub' },
    { id: 'out', by: 'bike', line: [[79, 67], [79, 44], [84, 42.5], [104, 42.5]], label: 'Cargo bikes out' },
  ],
  spans: [
    { id: 'walk', from: [62, 46], to: [62, 56], label: 'Clear', rank: 1 },
    { id: 'len', from: [24, 26], to: [64, 26] },
  ],
}

const curb: SiteConfig = {
  kind: 'site',
  kit: transitTop,
  size: [WIDE, 64],
  ground: 'paving',
  streets: withBikes(3, undefined, [{ id: 'cross', type: 'crosswalk', at: 45, length: 6 }]),
  areas: [
    { id: 'n1', type: 'building', box: [0, 58, WIDE, 6] },
    ...dividers(3, [[0, 42], [48, 84], [93, WIDE]]),
    ...outline('bay', [12, 28, 80, 8], 'Curb bay'),
    { id: 'store', type: 'building', box: [49, 29, 13, 6.4], label: 'Parcel store', rank: 1 },
  ],
  ramps: [{ id: 'rp', shape: 'straight', at: [45, 46], up: 'down' }],
  things: [
    lockers(54),
    { id: 'cb', type: 'cargo-bike', at: [[70, 32.5], [80.5, 32.5]], facing: 'right', label: 'Cargo bikes', rank: 2 },
    { id: 'fp', type: 'flex-post', at: [[64, 28.7], [71, 28.7], [78, 28.7], [85, 28.7], [91.5, 28.7]], label: 'Reflective posts', rank: 3 },
    { id: 'ws', type: 'wheel-stop', at: [92.6, 32], facing: 'right', size: 5 },
  ],
  figures: [
    on('truck', 27, 32), on('sedan', 102, 32), back('suv', 84, 13),
    on('walker', 42, 31), { who: 'walker-dress', at: [59, 53.5] }, back('wheelchair', 92, 52.5), on('cyclist', 14, 42.5), on('walker', 60, 4),
  ],
  routes: [
    { id: 'in', by: 'walk', line: [[39.5, 32.5], [48.5, 32.5]], label: 'Parcels off the truck' },
    { id: 'out', by: 'bike', line: [[87, 32.5], [91, 41], [95, 42.5], [106, 42.5]], label: 'Cargo bikes out' },
  ],
  spans: [
    { id: 'len', from: [12, 26], to: [92, 26], rank: 1 },
    { id: 'walk', from: [70, 46], to: [70, 56], label: 'Clear', rank: 1 },
  ],
}

const before: SiteConfig = {
  kind: 'site',
  size: [WIDE, 64],
  streets: painted(12),
  areas: [{ id: 'n1', type: 'building', box: [0, 58, WIDE, 6], doors: [{ at: [30, 58] }, { at: [86, 58] }] } satisfies SiteArea],
  figures: [
    on('sedan', 14, 42), on('suv', 36, 42), on('sedan', 58, 42), on('suv', 77, 42), on('sedan', 99, 42),
    on('truck', 62, 34), on('cyclist', 36, 35), on('sedan', 24, 26), back('wheelchair', 70, 50), on('walker', 47, 48), on('walker', 60, 4),
  ],
  routes: [
    { id: 'a', by: 'walk', line: [[49, 35], [47, 38], [47, 52], [30, 54], [30, 57.6]], label: 'One door' },
    { id: 'b', by: 'walk', line: [[33, 56], [38, 54], [86, 54], [86, 57.6]], label: 'Then the next' },
  ],
}

// Side view: cut from the hub to the middle of the street.
const mid: GroundPiece[] = [
  { id: 'bk', type: 'bike-lane', width: 7, z: 0, label: 'Bike lane', shortLabel: 'Bikes' },
  { id: 'dv', type: 'walk', width: 3, z: 0.5, surface: 'concrete', label: 'Divider', shortLabel: 'Curb' },
]
const sideIndoor: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 'fl', type: 'floor', width: 27, z: 0.5, label: 'Hub' },
    { id: 'sw', type: 'walk', width: 12, z: 0.5, label: 'Sidewalk' },
    ...mid,
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Loading zone', shortLabel: 'Zone' },
  ],
  structures: [{ id: 'hub', x: 0, width: 27, floors: [{ id: 'g', height: 13, use: 'open' }], liners: [{ id: 'shelf', floor: 'g', side: 'left', width: 10, use: 'shop', label: 'Parcel shelves' }], walls: { left: 'solid', right: 'glass' } }],
  things: [
    { id: 'cb', type: 'cargo-bike', x: 19, on: 'hub/g', label: 'Cargo bike' },
    { id: 'truck', type: 'truck', x: 53, on: 'pk', facing: 'left', label: 'Supply truck' },
  ],
  people: [{ who: 'walker', x: 12.5, on: 'hub/g', facing: 'right' }, { who: 'walker-dress', x: 32, on: 'sw' }, { who: 'cyclist', x: 42.5, on: 'bk' }],
}
const sideCurb: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 12, z: 0.5, label: 'Sidewalk' },
    ...mid,
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Curb bay' },
    laneCut,
  ],
  things: [{ id: 'truck', type: 'truck', x: 26, on: 'pk', facing: 'left', label: 'Supply truck' }, { id: 'car', type: 'car', x: 35, on: 'ln' }],
  people: [{ who: 'walker-dress', x: 6, on: 'sw' }, { who: 'cyclist', x: 15.5, on: 'bk' }],
}
const sideBefore: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 12, z: 0.5, label: 'Sidewalk' },
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking' },
    { id: 'bk', type: 'bike-lane', width: 6, z: 0, label: 'Painted bike lane', shortLabel: 'Bikes' },
    { ...laneCut, width: 12 },
  ],
  things: [{ id: 'truck', type: 'truck', x: 24, on: 'bk', facing: 'left', label: 'Delivery truck' }, { id: 'car', type: 'car', x: 15.6, on: 'pk' }],
  people: [{ who: 'walker', x: 6, on: 'sw' }],
}

const commonway = (place: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { place }, config, cutaway, description, cite })

const data: ViewerData = {
  id: 'FAC-NDH-17',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'place',
    label: 'Where the hub goes',
    default: 'indoor',
    options: [
      { id: 'indoor', label: 'Indoors', advice: 'preferred', note: 'Indoor or off-street space comes first, such as part of a garage or an empty storefront.' },
      { id: 'curb', label: 'Curb bay', note: 'Only after indoor or off-street space has been ruled out. It never takes walking space or a bike lane.' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Truck at every door',
      shortLabel: 'Truck only',
      description: 'A typical delivery with no hub, shown as an example. One large truck drives the whole route and stops again and again. Parked cars fill the curb, so here it stands in the painted bike lane, and a person biking has to wait or ride out into traffic. The driver carries parcels between parked cars to one door, then along the sidewalk to the next. Trucks are fast at this. In a small Seattle pilot, a truck made 19 deliveries an hour, against 8 for one cargo bike working from a hub. That bike\'s rider was new to the work. The street\'s widths are typical, not rules.',
      cite: [1],
      config: before,
      cutaway: sideBefore,
    },
    commonway('indoor', indoor, sideIndoor, 'A delivery hub in an old storefront, the first choice for where to put one. A supply truck stops in a loading zone at the curb. Its parcels are wheeled over the bike lane at a marked crossing and into the hub, where they wait on shelves. Cargo bikes, each needing about 3 by 10 ft, load inside. Riders walk them out over a second marked crossing, then ride in the protected bike lane, not on the sidewalk. Parcel lockers stand against the front wall, and about 10 ft of sidewalk stays clear in front of them. The hub drawn is about 1,800 sq ft, a typical storefront. A study for Washington, DC, found that a full hub needs 10,000 to 12,500.', [2, 3]),
    commonway('curb', curb, sideCurb, 'A delivery hub in a curb bay, used only after indoor or off-street space has been ruled out. The bay is 80 ft long, about four car spaces, like the curbside hubs New York planned. A supply truck stops at one end and unloads into a small parcel store. Cargo bikes, each needing about 3 by 10 ft, load at the other end. They leave through an opening in the divider and ride in the protected bike lane, not on the sidewalk. Parcel lockers stand against the building, and about 10 ft of sidewalk stays clear in front of them. The bay takes no walking space and no part of the bike lane. The layout inside the bay and the street\'s widths are typical.', [2, 3]),
  ],
}

export default data
