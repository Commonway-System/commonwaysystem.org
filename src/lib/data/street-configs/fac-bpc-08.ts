import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'

// Bike Parking Corral, FAC-BPC-08. Citation numbers are this page's References.
// Sourced or decided:
//   reflective posts beside traffic, wheel stops at both ends, 2 ft clear to
//   moving traffic; above 25 mph the racks go into a curb extension, a number
//   that is Commonway's own [5 and docs/decisions.md]; at least 8 bikes in one
//   space, one space about 20 ft long, 7 ft wide in Philadelphia [4]; 2 by 6 ft
//   for each bike [6]; racks 4 ft apart (Portland's spacing, docs/decisions.md);
//   riders walk in from the sidewalk.
// Worked out: a 6 ft long bike set square to the curb leaves only 1 ft of
//   Philadelphia's 7 ft lane, so the lane drawn is 8 ft (the Local bay width),
//   which leaves the full 2 ft. 4 racks at 4 ft take 16 ft of the 20 ft space,
//   so each end has 2 ft for a wheel stop.
// TYPICAL, not sourced: the street (12 ft sidewalk, 10 ft lanes, 8 ft far
//   sidewalk), the racks on the sidewalk in the baseline, the post spacing, the
//   car in the next space.

const SIDEWALK = 12
const street: Segment[] = [
  { id: 'sw-l', type: 'sidewalk', width: 8 },
  { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound', marking: 'none' },
  { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound', marking: 'none', label: 'Travel lane' },
  { id: 'pk', type: 'parking', width: 8, marking: 'none' },
  { id: 'sw-r', type: 'sidewalk', width: SIDEWALK },
]

// Down the drawing: far sidewalk 0 to 8, lanes to 28, parking 28 to 36, sidewalk to 48, shops to 54.
// The two marked spaces are 4 to 24 and 24 to 44.
const base: Pick<SiteConfig, 'kind' | 'size' | 'streets' | 'areas'> = {
  kind: 'site',
  size: [66, 54],
  streets: [{ id: 'st', along: 'x', at: 0, segments: street, cast: 'none' }],
  areas: [{ id: 'shop', type: 'building', box: [0, 48, 66, 6], label: 'Shops', rank: 3, doors: [{ at: [52, 48] }] }],
}
const lines: SiteConfig['areas'] = [4, 24, 44].map((x, i) => ({ id: `line-${i}`, type: 'marked' as const, box: [x - 0.2, 28.2, 0.4, 7.6] as [number, number, number, number] }))
const traffic: SiteConfig['figures'] = [{ who: 'sedan', at: [18, 23], turn: -90 }, { who: 'walker', at: [20, 4], turn: -90 }]

// A light painted box under the corral, so dark bikes show on the asphalt (typical).
const pad = { id: 'pad', type: 'marked' as const, box: [24.6, 29.6, 18.8, 6.4] as [number, number, number, number], surface: 'concrete' as const }
const slow: SiteConfig = {
  ...base,
  areas: [...base.areas!, ...lines, pad],
  rows: [{ id: 'bikes', type: 'rack', at: [26, 30], count: 4, facing: 'down', pitch: 4, label: 'Bike corral', rank: 1, full: 1, moved: 'now in a parking space' }],
  things: [
    { id: 'ws', type: 'wheel-stop', at: [[24.8, 32], [43.2, 32]], facing: 'right', size: 5, label: 'Wheel stops' },
    { id: 'fp', type: 'flex-post', at: [[25, 28.8], [29.5, 28.8], [34, 28.8], [38.5, 28.8], [43, 28.8]], label: 'Reflective posts' },
  ],
  figures: [...traffic, { who: 'sedan', at: [14, 32], turn: -90 }, { who: 'walker', at: [46, 42], turn: 90 }],
  spans: [
    { id: 'clear', from: [46, 28], to: [46, 30], label: 'Clear of traffic', rank: 1 },
    { id: 'walk', from: [22, 36], to: [22, 48], label: 'Walking space', rank: 1 },
    { id: 'space', from: [24, 46], to: [44, 46] },
  ],
}

const fast: SiteConfig = {
  ...slow,
  areas: [...base.areas!, lines![0], { id: 'ext', type: 'walk', points: [[23.5, 28], [44.5, 28], [46.5, 36.2], [21.5, 36.2]], label: 'Curb extension', rank: 1 }],
  rows: [{ ...slow.rows![0], moved: 'now on a curb extension' }],
  things: [],
}

const before: SiteConfig = {
  ...base,
  areas: [...base.areas!, ...lines],
  rows: [{ id: 'bikes', type: 'rack', at: [28, 37], count: 2, facing: 'down', pitch: 4, label: 'Racks on the sidewalk', rank: 1, full: 1 }],
  figures: [...traffic, { who: 'sedan', at: [14, 32], turn: -90 }, { who: 'sedan', at: [34, 32], turn: -90 }, { who: 'walker', at: [46, 45], turn: 90 }],
  spans: [{ id: 'walk', from: [22, 43], to: [22, 48], label: 'Walking space', rank: 1 }],
}

// Side view: x runs from the shops to the middle of the street, the same widths as above.
const lane = { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane' } as const
const sideBefore: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: SIDEWALK, z: 0.5, label: 'Sidewalk' },
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking' },
    lane,
  ],
  things: [
    { id: 'bikes', type: 'bike-rack', x: 8, on: 'sw', label: 'Rack on the sidewalk' },
    { id: 'car', type: 'car', x: 16, on: 'pk' },
    { id: 'moving', type: 'car', x: 25, on: 'ln' },
  ],
  people: [{ who: 'walker', x: 2.5, on: 'sw' }],
  spans: [{ id: 'walk', from: 0, to: 5, z: 7.6, label: 'Walking space', rank: 1 }],
}
const sideSlow: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: SIDEWALK, z: 0.5, label: 'Sidewalk' },
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Bike corral' },
    lane,
  ],
  things: [
    { id: 'bikes', type: 'bike-rack', x: 15, on: 'pk', label: 'Bike on a rack' },
    { id: 'fp', type: 'flex-post', x: 19, on: 'pk', label: 'Reflective post' },
    { id: 'moving', type: 'car', x: 25, on: 'ln' },
  ],
  people: [{ who: 'walker', x: 6, on: 'sw' }],
  spans: [
    { id: 'walk', from: 0, to: SIDEWALK, z: 7.2, label: 'Walking space', rank: 2 },
    { id: 'clear', from: 18, to: 20, z: 5.2, label: 'Clear of traffic', rank: 1 },
  ],
}
const sideFast: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: SIDEWALK, z: 0.5, label: 'Sidewalk' },
    { id: 'pk', type: 'walk', width: 8, z: 0.5, label: 'Curb extension' },
    lane,
  ],
  things: [
    { id: 'bikes', type: 'bike-rack', x: 15, on: 'pk', label: 'Bike on a rack' },
    { id: 'moving', type: 'car', x: 25, on: 'ln' },
  ],
  people: [{ who: 'walker', x: 6, on: 'sw' }],
  spans: [
    { id: 'walk', from: 0, to: SIDEWALK, z: 7.2, label: 'Walking space', rank: 2 },
    { id: 'clear', from: 18, to: 20, z: 5.2, label: 'Clear of traffic', rank: 1 },
  ],
}

const commonway = (speed: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { speed }, config, cutaway, description, cite })

const data: ViewerData = {
  id: 'FAC-BPC-08',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'speed',
    label: 'Street speed',
    default: 'slow',
    options: [
      { id: 'slow', label: '25 mph or less' },
      { id: 'fast', label: 'Above 25 mph' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Racks on the sidewalk',
      shortLabel: 'Sidewalk racks',
      description: 'A common layout, shown as a typical example. Cars are parked in both marked spaces along the curb. Bike racks stand on the sidewalk in front of the shops. Two racks hold only four bikes, and the bikes stick out into the walking space. Here about 5 ft of the 12 ft sidewalk is left clear beside them. When more people ride than sidewalk racks can hold, a corral in the street is the next step. The sidewalk and lane widths, and where the racks stand, are typical, not rules.',
      cite: [2],
      config: before,
      cutaway: sideBefore,
    },
    commonway('slow', slow, sideSlow, 'A bike corral on a street of 25 mph or less. One car space along the curb, about 20 ft long, holds four racks and eight bikes. The bikes are about 6 ft long and point at the curb, and riders walk in from the sidewalk. The whole 12 ft sidewalk stays free. A wheel stop at each end keeps parked cars out, and reflective posts stand beside traffic. There are 2 ft clear between the bikes and moving cars. The parking lane is drawn 8 ft wide so those 2 ft fit. Posts help drivers see the corral, but they do not stop a car. A car is parked in the next space.', [4, 5, 6]),
    commonway('fast', fast, sideFast, 'A bike corral on a street faster than 25 mph. The racks are built into a curb extension, a piece of sidewalk that reaches into the parking lane, level with the rest of the sidewalk. The curb stands between the bikes and traffic, so posts and wheel stops are not needed. The extension takes one car space, about 20 ft long, and holds four racks and eight bikes. There are still 2 ft clear between the bikes and moving cars. Riders walk in from the sidewalk. The 25 mph line is the Commonway System\'s own. The extension is drawn 8 ft wide, and its shape is typical.', [4, 5, 6]),
  ],
}

export default data
