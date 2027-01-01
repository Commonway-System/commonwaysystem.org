import type { CutawayConfig, GroundPiece } from '$lib/viewer/cutaway/types'
import type { P, SiteArea, SiteConfig } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'
import { back, dividers, laneCut, on, outline, painted, plain, roadOnly, withBikes } from './_curb-street'

// Pick-Up and Drop-Off Zone, FAC-PDZ-18. Citation numbers are this page's References.
// Sourced or decided:
//   one accessible space per 100 ft of zone; pull-up space 8 by 20 ft; access
//   aisle 5 ft wide, full length, level with the vehicle, outside the travel
//   lane; the middle half of the sidewalk beside it free of objects; the aisle
//   joins the walking route by a curb ramp [1]; 60 ft in the middle of a block,
//   20 ft a vehicle [2]; a 7 ft protected bike lane that the zone stays out of
//   (docs/decisions.md).
// TYPICAL, not sourced: the street (_curb-street.ts), cutting the aisle into the
//   sidewalk, the 5 ft divider (the aisle's width carried along), the 6 ft ramp
//   for a 6 in curb (8.3%), the clinic, and both "No drop-off zone" streets.

const WIDE = 96
const clinic = (y: number): SiteArea => ({ id: 'shop', type: 'building', box: [0, y, WIDE, 6], label: 'Clinic', rank: 3, doors: [{ at: [62, y] }] })
const zone: SiteArea[] = [
  ...outline('zone', [15, 28, 40, 8], 'Drop-off spaces'),
  ...outline('acc', [55, 28, 20, 8], 'Accessible space'),
  { id: 'aisle', type: 'marked', box: [55.2, 36.2, 19.6, 4.6], label: 'Access aisle', rank: 1 },
]

const alone: SiteConfig = {
  kind: 'site',
  size: [WIDE, 54],
  ground: 'paving',
  streets: roadOnly(),
  areas: [
    clinic(48),
    { id: 'sw', type: 'walk', points: [[0, 36], [55, 36], [55, 41], [75, 41], [75, 36], [WIDE, 36], [WIDE, 48], [0, 48]] as P[] },
    ...zone,
  ],
  ramps: [{ id: 'rp', shape: 'straight', at: [75, 38.5], up: 'right', width: 5, sides: 'curb', label: 'Curb ramp', rank: 1 }],
  figures: [on('suv', 66, 32), on('sedan', 25, 32), back('sedan', 34, 13), on('wheelchair', 63, 38.5), { who: 'adult-child', at: [20, 39.5], turn: 0 }, back('cane', 44, 44), on('walker', 86, 4)],
  routes: [{ id: 'way', by: 'walk', line: [[67, 38.5], [84, 38.5], [84, 44.5], [62, 44.5], [62, 47.6]], label: 'Car to the door, no step' }],
  spans: [
    { id: 'len', from: [15, 26], to: [75, 26], label: 'Zone', rank: 1 },
    { id: 'acc-l', from: [55, 29.6], to: [75, 29.6], rank: 1 },
    { id: 'acc-w', from: [56.6, 28], to: [56.6, 36], rank: 1 },
    { id: 'aisle-w', from: [56.6, 36], to: [56.6, 41], rank: 1 },
    { id: 'walk', from: [50, 41], to: [50, 48], label: 'Walking space' },
  ],
}

const beside: SiteConfig = {
  ...alone,
  size: [WIDE, 66],
  streets: withBikes(5, undefined, [{ id: 'cross', type: 'crosswalk', at: 78, length: 6, label: 'Marked crossing' }]),
  areas: [clinic(60), ...dividers(5, [[0, 55], [81, WIDE]]), ...zone],
  ramps: [{ id: 'rp', shape: 'straight', at: [78, 48], up: 'down', label: 'Curb ramp', rank: 1 }],
  figures: [on('suv', 66, 32), on('sedan', 25, 32), back('sedan', 34, 13), on('wheelchair', 63, 38.5), { who: 'adult-child', at: [27, 38.5], turn: -90 }, back('cane', 44, 56), on('cyclist', 20, 44.5), on('walker', 86, 4)],
  routes: [{ id: 'way', by: 'walk', line: [[67, 38.5], [78, 38.5], [78, 56.5], [62, 56.5], [62, 59.6]], label: 'Car to the door, no step' }],
  spans: [
    ...alone.spans!.filter(s => s.id !== 'walk'),
    { id: 'bike-w', from: [50, 41], to: [50, 48], rank: 1 },
  ],
}

const inLane: SiteConfig = {
  ...alone,
  ground: undefined,
  streets: plain(),
  areas: [clinic(48)],
  ramps: [],
  figures: [on('suv', 12, 32), on('sedan', 32, 32), on('sedan', 54, 32), on('suv', 75, 32), on('sedan', 60, 23), on('sedan', 34, 23), on('walker', 64.5, 33), back('cane', 44, 44), on('walker', 86, 4)],
  routes: [{ id: 'way', by: 'walk', line: [[64.5, 27.5], [64.5, 42], [62, 47.6]], label: 'Between parked cars, over the curb' }],
  spans: [],
}
const inBikes: SiteConfig = {
  ...inLane,
  size: [WIDE, 66],
  streets: painted(14),
  areas: [clinic(60)],
  figures: [on('suv', 12, 42), on('sedan', 32, 42), on('sedan', 54, 42), on('suv', 75, 42), on('sedan', 60, 34.5), on('cyclist', 40, 35), on('walker', 64.5, 43), back('cane', 44, 56), on('walker', 86, 4)],
  routes: [{ id: 'way', by: 'walk', line: [[64.5, 38], [64.5, 54], [62, 59.6]], label: 'Between parked cars, over the curb' }],
}

// Side view: cut across the street at the accessible space, looking along it.
const pull: GroundPiece[] = [
  { id: 'ai', type: 'parking', width: 5, z: 0, label: 'Access aisle', shortLabel: 'Aisle' },
  { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Pull-up space', shortLabel: 'Space' },
  laneCut,
]
const sideAlone: CutawayConfig = {
  kind: 'cutaway',
  ground: [{ id: 'sw', type: 'walk', width: 7, z: 0.5, label: 'Walking space', shortLabel: 'Walk' }, ...pull],
  things: [{ id: 'van', type: 'car', x: 16.2, on: 'pk', label: 'Car at the curb' }, { id: 'car', type: 'car', x: 25, on: 'ln' }],
  people: [{ who: 'cane', x: 3.2, on: 'sw' }, { who: 'wheelchair', x: 9.6, on: 'ai', facing: 'left' }],
}
const sideBeside: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 12, z: 0.5, label: 'Sidewalk' },
    { id: 'bk', type: 'bike-lane', width: 7, z: 0, label: 'Bike lane' },
    ...pull,
  ],
  things: [{ id: 'van', type: 'car', x: 28.2, on: 'pk', label: 'Car at the curb' }, { id: 'car', type: 'car', x: 37, on: 'ln' }],
  people: [{ who: 'cane', x: 6, on: 'sw' }, { who: 'cyclist', x: 15.5, on: 'bk' }, { who: 'wheelchair', x: 21.6, on: 'ai', facing: 'left' }],
}
const walk = (width: number): GroundPiece => ({ id: 'sw', type: 'walk', width, z: 0.5, label: 'Sidewalk' })
const parked: GroundPiece = { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking' }
const sideInLane: CutawayConfig = {
  kind: 'cutaway',
  ground: [walk(12), parked, laneCut],
  things: [{ id: 'van', type: 'car', x: 25, on: 'ln', label: 'Stopped in the lane' }, { id: 'car', type: 'car', x: 15.5, on: 'pk' }],
  people: [{ who: 'cane', x: 6, on: 'sw' }],
}
const sideInBikes: CutawayConfig = {
  ...sideInLane,
  ground: [walk(14), parked, { id: 'bk', type: 'bike-lane', width: 6, z: 0, label: 'Painted bike lane', shortLabel: 'Bikes' }, { ...laneCut, width: 12 }],
  things: [{ id: 'van', type: 'car', x: 25.5, on: 'bk', label: 'Stopped in the bike lane' }, { id: 'car', type: 'car', x: 17.5, on: 'pk' }],
}

const entry = (id: 'baseline' | 'commonway', bike: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id, when: { bike }, ...(id === 'baseline' ? { label: 'No drop-off zone', shortLabel: 'No zone' } : {}), config, cutaway, description, ...(cite.length ? { cite } : {}) })

const data: ViewerData = {
  id: 'FAC-PDZ-18',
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
    entry('baseline', 'none', inLane, sideInLane, 'A typical street with no drop-off zone, shown as an example of what goes wrong. Parked cars fill the curb in front of a clinic. A driver dropping someone off stops in the travel lane, and the car behind has to wait. The passenger gets out beside traffic, squeezes between two parked cars and steps up over the curb. Someone using a wheelchair could not get through at all. The street, with its 12 ft sidewalk, 8 ft parking lane and 10 ft travel lanes, is typical, not a rule.', []),
    entry('commonway', 'none', alone, sideAlone, 'A drop-off zone in the middle of a block, in front of a clinic. It is 60 ft long, room for three vehicles, and it is for stopping, not waiting. The space nearest the door is accessible. Its pull-up space is 8 ft wide and 20 ft long, and an access aisle 5 ft wide runs along its full length. The aisle is level with the car and outside the travel lane, so a person using a wheelchair can get out onto level ground. A curb ramp at the end of the aisle leads to the sidewalk and the door. Here the aisle is cut into a 12 ft sidewalk, which leaves 7 ft to walk. Cutting it in this way, and the street\'s widths, are typical.', [1, 2]),
    entry('baseline', 'protected', inBikes, sideInBikes, 'A typical street with a painted bike lane and no drop-off zone, shown as an example of what goes wrong. The bike lane runs between the travel lane and parked cars. A driver dropping someone off at a clinic stops in the bike lane, and a person biking has to wait or ride out into traffic. The passenger gets out into the bike lane, squeezes between two parked cars and steps up over the curb. Someone using a wheelchair could not get through at all. The widths, such as the 6 ft bike lane, are typical, not rules.', []),
    entry('commonway', 'protected', beside, sideBeside, 'A drop-off zone beside a protected bike lane, in front of a clinic. From the street to the door come the travel lane, the 60 ft zone, a raised divider, the 7 ft bike lane and the sidewalk. No car enters the bike lane. The accessible pull-up space is 8 ft wide and 20 ft long. Beside it the divider stops, leaving an access aisle 5 ft wide, level with the car. From the aisle, one marked, level crossing leads over the bike lane to a curb ramp and the door. People from the other two spaces step out onto the divider. The divider\'s 5 ft width, the crossing\'s place and the other street widths are typical.', [1, 2]),
  ],
}

export default data
