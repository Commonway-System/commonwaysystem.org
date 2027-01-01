import type { CutawayConfig, GroundPiece } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'
import { back, type Box, dividers, laneCut, on, outline, painted, plain, withBikes } from './_curb-street'

// Loading Zone, FAC-LDZ-16. Citation numbers are this page's References.
// Sourced or decided:
//   40 ft, Providence's standard length, at the end of a block so a truck can
//   pull straight in [2]; no stopping within 20 ft of a crossing at 25 mph or
//   less, 30 ft at 26 to 35 (docs/decisions.md); a curb ramp at the zone
//   (Commonway's own rule, the page); the bike lane keeps its 7 ft and is crossed
//   at one marked, level place (the page, docs/decisions.md); a raised crosswalk
//   is the default (docs/decisions.md).
// TYPICAL, not sourced: the street (_curb-street.ts), the 24 ft box truck, the
//   6 ft ramp for a 6 in curb (8.3%), where the ramp, doors and 6 ft opening are,
//   and both "No loading zone" streets.
// The renderer has no hand truck: a person and a numbered route stand in.

const WIDE = 90
const shops = (y: number) => ({ id: 'shop', type: 'building' as const, box: [0, y, WIDE, 6] as Box, label: 'Shops', rank: 3 as const, doors: [{ at: [54, y] as [number, number] }] })
const crosswalk = { id: 'xw', type: 'raised-crosswalk' as const, at: 5, length: 10, label: 'Crosswalk', warningDepth: 2 }
const corner = { id: 'corner', type: 'marked' as const, box: [10.4, 28.3, 19.2, 7.4] as Box, label: 'Clear corner' }

const alone: SiteConfig = {
  kind: 'site',
  size: [WIDE, 54],
  streets: plain([crosswalk]),
  areas: [shops(48), corner, ...outline('zone', [30, 28, 40, 8], 'Loading zone')],
  ramps: [{ id: 'rp', shape: 'straight', at: [37, 36], up: 'down', label: 'Curb ramp', rank: 1 }],
  figures: [on('truck', 57, 32), on('sedan', 80, 32), back('sedan', 60, 13), on('walker', 41, 32), back('wheelchair', 72, 44), back('walker', 15, 42), on('walker-dress', 60, 4)],
  routes: [{ id: 'goods', by: 'walk', line: [[39, 32], [37, 33], [37, 45], [53, 45], [54, 47.6]], label: 'Hand truck, truck to door' }],
  spans: [
    { id: 'len', from: [30, 26], to: [70, 26], rank: 1 },
    { id: 'clear', from: [10, 26], to: [30, 26], rank: 1 },
  ],
}

const beside: SiteConfig = {
  ...alone,
  size: [WIDE, 64],
  ground: 'paving',
  streets: withBikes(3, [crosswalk], [{ id: 'xw2', type: 'raised-crosswalk', at: 5, length: 10, warningDepth: 2 }, { id: 'cross', type: 'crosswalk', at: 37, length: 6, label: 'Marked crossing' }]),
  areas: [shops(58), corner, ...dividers(3, [[0, 34], [40, WIDE]]), ...outline('zone', [30, 28, 40, 8], 'Loading zone')],
  ramps: [{ id: 'rp', shape: 'straight', at: [37, 46], up: 'down', label: 'Curb ramp', rank: 1 }],
  figures: [on('truck', 57, 32), on('sedan', 80, 32), back('sedan', 60, 13), on('walker', 41, 32), back('wheelchair', 72, 54), back('walker', 15, 52), on('cyclist', 83, 42.5), on('child-cyclist', 62, 42.5), on('walker-dress', 60, 4)],
  routes: [{ id: 'goods', by: 'walk', line: [[39, 32], [37, 33], [37, 55], [53, 55], [54, 57.6]], label: 'Hand truck, truck to door' }],
  spans: [...alone.spans!, { id: 'bike-w', from: [72, 39], to: [72, 46], rank: 1 }],
}

const inLane: SiteConfig = {
  ...alone,
  streets: plain([{ id: 'xw', type: 'crosswalk', at: 5, length: 10, label: 'Crosswalk' }]),
  areas: [shops(48)],
  ramps: [],
  figures: [on('sedan', 24, 32), on('suv', 43, 32), on('sedan', 63, 32), on('suv', 82, 32), on('truck', 65, 23), on('sedan', 26, 23), back('wheelchair', 72, 44), back('walker', 15, 42), on('walker-dress', 60, 4)],
  routes: [{ id: 'goods', by: 'walk', line: [[52, 24], [53, 28], [53, 47.6]], label: 'Over the curb, between parked cars' }],
  spans: [],
}
const inBikes: SiteConfig = {
  ...inLane,
  size: [WIDE, 64],
  streets: painted(12, [{ id: 'xw', type: 'crosswalk', at: 5, length: 10, label: 'Crosswalk' }]),
  areas: [shops(58)],
  figures: [on('sedan', 24, 42), on('suv', 43, 42), on('sedan', 63, 42), on('suv', 82, 42), on('truck', 65, 34), on('cyclist', 36, 35), back('wheelchair', 72, 54), back('walker', 15, 52), on('walker-dress', 60, 4)],
  routes: [{ id: 'goods', by: 'walk', line: [[52, 35], [53, 38], [53, 57.6]], label: 'Over the curb, between parked cars' }],
}

// Side view: cut across the street at the curb ramp, looking at the back of the truck.
const walk: GroundPiece[] = [
  { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Clear path', shortLabel: 'Path' },
  { id: 'rp', type: 'walk', width: 6, z: 0.5, zEnd: 0, warning: 'right', label: 'Ramp' },
]
const zone: GroundPiece = { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Loading zone', shortLabel: 'Zone' }
const sideAlone: CutawayConfig = {
  kind: 'cutaway',
  ground: [...walk, zone, laneCut],
  things: [{ id: 'truck', type: 'truck', x: 16, on: 'pk', facing: 'left', label: 'Truck' }, { id: 'car', type: 'car', x: 25, on: 'ln' }],
  people: [{ who: 'walker', x: 3, on: 'sw' }],
  slopes: [{ id: 's', on: 'rp', label: 'Slope', rank: 1 }],
}
const sideBeside: CutawayConfig = {
  ...sideAlone,
  ground: [...walk, { id: 'bk', type: 'bike-lane', width: 7, z: 0, label: 'Bike lane' }, { id: 'op', type: 'road', width: 3, z: 0, label: 'Opening', shortLabel: 'Gap' }, zone, laneCut],
  things: [{ id: 'truck', type: 'truck', x: 26, on: 'pk', facing: 'left', label: 'Truck' }, { id: 'car', type: 'car', x: 35, on: 'ln' }],
  people: [{ who: 'walker', x: 3, on: 'sw' }, { who: 'cyclist', x: 15.5, on: 'bk' }],
}
const sw: GroundPiece = { id: 'sw', type: 'walk', width: 12, z: 0.5, label: 'Sidewalk' }
const parked: GroundPiece = { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking' }
const sideInLane: CutawayConfig = {
  kind: 'cutaway',
  ground: [sw, parked, laneCut],
  things: [{ id: 'truck', type: 'truck', x: 25.2, on: 'ln', facing: 'left', label: 'Truck in the lane' }, { id: 'car', type: 'car', x: 16, on: 'pk' }],
  people: [{ who: 'walker', x: 6, on: 'sw' }],
}
const sideInBikes: CutawayConfig = {
  ...sideInLane,
  ground: [sw, parked, { id: 'bk', type: 'bike-lane', width: 6, z: 0, label: 'Painted bike lane', shortLabel: 'Bikes' }, { ...laneCut, width: 12 }],
  things: [{ id: 'truck', type: 'truck', x: 24, on: 'bk', facing: 'left', label: 'Truck in the bike lane' }, { id: 'car', type: 'car', x: 15.6, on: 'pk' }],
}

const entry = (id: 'baseline' | 'commonway', bike: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id, when: { bike }, ...(id === 'baseline' ? { label: 'No loading zone', shortLabel: 'No zone' } : {}), config, cutaway, description, cite })

const data: ViewerData = {
  id: 'FAC-LDZ-16',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'bike',
    label: 'Bike lane',
    default: 'none',
    options: [{ id: 'none', label: 'No bike lane' }, { id: 'protected', label: 'With a bike lane' }],
  }],
  configs: [
    entry('baseline', 'none', inLane, sideInLane, 'A typical street with no loading zone, shown as an example of what goes wrong. Parked cars fill the curb, so a delivery truck stops in the travel lane. The car behind it has to wait or swing into oncoming traffic. The driver wheels goods between two parked cars and lifts them over the curb, because there is no ramp. In a Seattle study of curbs around five buildings, 41% of commercial vehicles parked somewhere they were not allowed to. The street, with its 12 ft sidewalk and 10 ft lanes, is typical, not a rule.', [1]),
    entry('commonway', 'none', alone, sideAlone, 'A loading zone 40 ft long, the standard length in Providence, Rhode Island. It is near the end of a block, 20 ft past a raised crosswalk, so the corner stays clear and a truck can pull straight in. The box truck drawn here stands fully inside the zone, out of the travel lane. Behind it, a curb ramp leads up to the sidewalk. The driver wheels a hand truck up the ramp and along to a shop door without lifting it over a curb. About 6 ft of flat sidewalk stays clear beside the ramp for people walking. On a street at 26 to 35 mph, the zone starts 30 ft from the crosswalk. The truck\'s size, the street\'s widths and the ramp\'s place are typical.', [2]),
    entry('baseline', 'protected', inBikes, sideInBikes, 'A typical street with a painted bike lane and no loading zone, shown as an example of what goes wrong. The bike lane runs between the travel lane and a row of parked cars. With nowhere else to stop, a delivery truck blocks it. A person biking has to wait or ride out into car traffic. The driver wheels goods between two parked cars and lifts them over the curb, because there is no ramp. In a Seattle study of curbs around five buildings, 41% of commercial vehicles parked somewhere they were not allowed to. The widths, such as the 6 ft bike lane, are typical, not rules.', [1]),
    entry('commonway', 'protected', beside, sideBeside, 'A loading zone beside a protected bike lane. From the street to the shops come the travel lane, the 40 ft loading zone, a raised divider, the bike lane and the sidewalk. The truck never enters the bike lane, which keeps its full 7 ft. The driver wheels a hand truck through an opening in the divider, over the bike lane at one marked, level crossing, and up a curb ramp to the shops. Drivers and riders can see each other there. The zone starts 20 ft past a raised crosswalk, or 30 ft on a street at 26 to 35 mph. The 40 ft is the standard length in Providence, Rhode Island. The 3 ft divider and the other street widths are typical.', [2]),
  ],
}

export default data
