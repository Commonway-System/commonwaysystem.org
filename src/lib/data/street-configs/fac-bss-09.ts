import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'

// Bike-Share Station, FAC-BSS-09. Citation numbers are this page's References.
// Sourced or decided:
//   a parking lane 8 ft or wider; 1 to 3 ft behind the bikes to pull them out;
//   wheel stops about 3 ft from the end of a station, with flexible posts; at
//   least 3 ft from a crosswalk [3]; at least 6 ft of walking space left on a
//   sidewalk [4]; low docks posted against clear corners, kiosk at the end
//   farthest from the crossing and outside the 20 or 30 ft (the kiosk rule is
//   Commonway's own, docs/decisions.md).
// TYPICAL, not sourced by the page: 14 docks in about 42 ft (New York's example
//   drawing, in docs/review/patterns/notes/FAC-BSS-09.md); the 2 ft between a
//   sidewalk station and the curb; the street (14 ft sidewalk, 10 ft lanes, 8 ft
//   far sidewalk); the baseline, which is an example of what goes wrong.

const SIDEWALK = 14
const street: Segment[] = [
  { id: 'sw-l', type: 'sidewalk', width: 8 },
  { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound', marking: 'none' },
  { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound', marking: 'none', label: 'Travel lane' },
  { id: 'pk', type: 'parking', width: 8, marking: 'none' },
  { id: 'sw-r', type: 'sidewalk', width: SIDEWALK },
]

// Down the drawing: far sidewalk 0 to 8, lanes to 28, parking 28 to 36, sidewalk to 50, shops to 56.
// The crosswalk covers x 5 to 15.
const base: Pick<SiteConfig, 'kind' | 'size' | 'streets' | 'areas'> = {
  kind: 'site',
  size: [84, 56],
  streets: [{ id: 'st', along: 'x', at: 0, segments: street, cast: 'none', features: [{ id: 'xw', type: 'crosswalk', at: 10, length: 10, label: 'Crosswalk' }] }],
  areas: [{ id: 'shop', type: 'building', box: [0, 50, 84, 6], label: 'Shops', rank: 3, doors: [{ at: [40, 50] }] }],
}
const drivers: SiteConfig['figures'] = [{ who: 'sedan', at: [72, 23], turn: -90 }, { who: 'walker', at: [70, 4], turn: -90 }]
/** 14 docks, 2.7 ft apart, then the kiosk at the far end: 42 ft in all. */
const docks = (at: [number, number], facing: 'up' | 'down', moved: string): NonNullable<SiteConfig['rows']>[number] =>
  ({ id: 'docks', type: 'dock', at, count: 14, facing, pitch: 2.7, label: 'Docked bikes', rank: 1, full: 0.75, moved })

const inStreet: SiteConfig = {
  ...base,
  rows: [docks([21, 30], 'down', 'now in the parking lane')],
  things: [
    { id: 'kiosk', type: 'kiosk', at: [61, 33.5], label: 'Kiosk', rank: 1, moved: 'now at the far end' },
    { id: 'ws', type: 'wheel-stop', at: [[18, 32], [66, 32]], facing: 'right', size: 5, label: 'Wheel stops' },
    { id: 'fp', type: 'flex-post', at: [[18, 28.8], [30, 28.8], [42, 28.8], [54, 28.8], [66, 28.8]], label: 'Reflective posts' },
  ],
  figures: [...drivers, { who: 'walker', at: [30, 45], turn: -90 }, { who: 'sedan', at: [77, 32], turn: -90 }],
  spans: [
    { id: 'xwgap', from: [15, 38.5], to: [21, 38.5], label: 'Station to crosswalk', rank: 1 },
    { id: 'kgap', from: [15, 23], to: [60, 23], label: 'Kiosk to crosswalk' },
    { id: 'walk', from: [72, 36], to: [72, 50], label: 'Walking space', rank: 1 },
    { id: 'room', from: [63.5, 28], to: [63.5, 30], label: 'Behind the bikes' },
  ],
}

const onSidewalk: SiteConfig = {
  ...base,
  rows: [docks([18, 38], 'up', 'now on the sidewalk')],
  things: [{ id: 'kiosk', type: 'kiosk', at: [58, 39.5], label: 'Kiosk', rank: 1, moved: 'now at the far end' }],
  figures: [...drivers, { who: 'walker', at: [30, 47], turn: -90 }, { who: 'sedan', at: [44, 32], turn: -90 }, { who: 'sedan', at: [65, 32], turn: -90 }],
  spans: [
    { id: 'xwgap', from: [15, 41], to: [18, 41], label: 'Station to crosswalk', rank: 1 },
    { id: 'kgap', from: [15, 23], to: [57, 23], label: 'Kiosk to crosswalk' },
    { id: 'walk', from: [54, 44], to: [54, 50], label: 'Walking space', rank: 1 },
  ],
}

const careless: SiteConfig = {
  ...base,
  rows: [docks([20, 41], 'up', '')],
  things: [{ id: 'kiosk', type: 'kiosk', at: [17, 42.5], label: 'Kiosk', rank: 1 }],
  figures: [...drivers, { who: 'walker', at: [34, 48.4], turn: -90 }, { who: 'sedan', at: [44, 32], turn: -90 }, { who: 'sedan', at: [65, 32], turn: -90 }],
  spans: [
    { id: 'kgap', from: [15, 39.2], to: [16, 39.2], label: 'Kiosk to crosswalk', rank: 1 },
    { id: 'walk', from: [64, 47], to: [64, 50], label: 'Walking space', rank: 1 },
  ],
}

// Side view: x runs from the shops to the middle of the street, the same widths as above.
const lane = { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane' } as const
const sideStreet: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: SIDEWALK, z: 0.5, label: 'Sidewalk' },
    { id: 'sta', type: 'parking', width: 8, z: 0, label: 'Station' },
    lane,
  ],
  things: [
    { id: 'bike', type: 'bike-dock', x: 17.2, on: 'sta', facing: 'left', label: 'Bike in its dock' },
    { id: 'fp', type: 'flex-post', x: 21.2, on: 'sta', label: 'Reflective post' },
    { id: 'moving', type: 'car', x: 28, on: 'ln' },
  ],
  people: [{ who: 'walker', x: 7, on: 'sw' }],
  spans: [
    { id: 'walk', from: 0, to: SIDEWALK, z: 7.4, label: 'Walking space', rank: 1 },
    { id: 'room', from: 20, to: 22, z: 5.2, label: 'Behind the bikes' },
  ],
}
const sideSidewalk: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Walking space' },
    { id: 'sta', type: 'walk', width: 8, z: 0.5, label: 'Station' },
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking' },
    lane,
  ],
  things: [
    { id: 'bike', type: 'bike-dock', x: 9.2, on: 'sta', label: 'Bike in its dock' },
    { id: 'car', type: 'car', x: 18, on: 'pk' },
    { id: 'moving', type: 'car', x: 28, on: 'ln' },
  ],
  people: [{ who: 'walker', x: 3, on: 'sw' }],
  spans: [{ id: 'walk', from: 0, to: 6, z: 7.4, label: 'Walking space', rank: 1 }],
}
const sideCareless: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 3, z: 0.5, label: 'Walking space', shortLabel: 'Walk' },
    { id: 'sta', type: 'walk', width: 11, z: 0.5, label: 'Station' },
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking' },
    lane,
  ],
  things: [
    { id: 'bike', type: 'bike-dock', x: 6.2, on: 'sta', label: 'Bike in its dock' },
    { id: 'car', type: 'car', x: 18, on: 'pk' },
    { id: 'moving', type: 'car', x: 28, on: 'ln' },
  ],
  people: [{ who: 'walker', x: 1.6, on: 'sw' }],
  spans: [{ id: 'walk', from: 0, to: 3, z: 7.4, label: 'Walking space', rank: 1 }],
}

const commonway = (place: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { place }, config, cutaway, description, cite })

const data: ViewerData = {
  id: 'FAC-BSS-09',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'place',
    label: 'Where the station goes',
    default: 'street',
    options: [
      { id: 'street', label: 'In the parking lane' },
      { id: 'sidewalk', label: 'On the sidewalk' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Placed without rules',
      shortLabel: 'No rules',
      description: 'An example of what goes wrong, not a standard. A bike-share station is set on the sidewalk with no rules. The kiosk stands right beside the crosswalk, where its tall face can hide a person about to cross. The bikes take so much of the 14 ft sidewalk that about 3 ft is left between them and the shops. A station should leave at least 6 ft to walk. Cars are parked in the curb lane. The street, the station\'s size and its exact place are typical, chosen to show these two mistakes.',
      cite: [3, 4],
      config: careless,
      cutaway: sideCareless,
    },
    commonway('street', inStreet, sideStreet, 'A bike-share station in an 8 ft parking lane, near a crosswalk. About 14 docks and a kiosk take about 42 ft; that size is a typical example. The docks are low, so drivers and people crossing can see over them. The station starts 6 ft past the crosswalk. The kiosk, the one tall part, is at the far end, more than 20 ft from the crosswalk. A wheel stop 3 ft past each end keeps parked cars out, and reflective posts stand beside traffic. About 2 ft is left behind the bikes to pull them out. The whole 14 ft sidewalk stays free. On a street at 26 to 35 mph, the kiosk must be over 30 ft away.', [3]),
    commonway('sidewalk', onSidewalk, sideSidewalk, 'A bike-share station on a wide sidewalk, near a crosswalk. About 14 docks and a kiosk take about 42 ft; that size is a typical example. The docks are by the curb, and at least 6 ft of clear walking space stays behind the bikes. Riders pull their bikes out into that space. The station starts 3 ft past the crosswalk. The docks are low, and the kiosk, the one tall part, is at the far end, more than 20 ft from the crosswalk. Cars are parked in the curb lane. The 14 ft sidewalk and the 2 ft between the station and the curb are typical. On a street at 26 to 35 mph, the kiosk must be over 30 ft away.', [3, 4]),
  ],
}

export default data
