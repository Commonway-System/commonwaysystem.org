import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig } from '$lib/viewer/site/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'

// Transit Platform, FAC-TPL-02. Citation numbers are this page's own References.
//
// Sourced or decided:
//   bus platforms 8 to 11 in where buses pull in close, else 4 to 6 in [2];
//   rail: gap at most 3 in and height difference at most 5/8 in [1], both
//   drawn at those limits; boarding area 8 ft deep by 5 ft along the curb [3];
//   warning strip 24 in deep on the edge of a raised platform only [3], so
//   none at curb height (PROWAG: a boarding platform is above curb height).
// TYPICAL, not sourced: the drawn 9.5 in and 6 in; bus floor 12 in (a low
//   floor bus that has knelt); the 14 in low-floor light rail platform; the
//   bus gap; sidewalk, lane, track and platform widths apart from the 8 ft;
//   the 50 ft platform length; the whole "Ordinary curb stop".

const IN = 1 / 12
const BUS_FLOOR = 12 * IN
const RAIL_Z = 14 * IN
const GAP = 3 * IN
const DIFF = 5 / 8 * IN

// ---- Side view: cut across the street at the bus or train door.

const bus = (z: number, raised: boolean): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
    { id: 'pl', type: raised ? 'platform' : 'walk', width: 8, z, warning: raised ? 'right' : undefined, label: raised ? 'Platform' : 'Boarding area', shortLabel: raised ? 'Platform' : 'Boarding' },
    { id: 'ln', type: 'road', width: 11, z: 0, label: 'Bus lane' },
    { id: 'l2', type: 'road', width: 10, z: 0, label: 'Other lane' },
  ],
  things: [
    { id: 'pole', type: 'sign', x: 7, on: 'pl' },
    { id: 'bus', type: 'bus', x: 14 + 0.2 + 4.25, on: 'ln', floor: BUS_FLOOR, label: 'Bus' },
    { id: 'car', type: 'car', x: 30, on: 'l2' },
  ],
  people: [{ who: 'walker', x: 3, on: 'sw' }, { who: 'wheelchair', x: 10.4, on: 'pl', facing: 'right' }],
  detail: {
    x: 14,
    z: 0.65,
    radius: 1.2,
    label: 'The edge',
    heights: [{ from: 0, to: z, x: 13.45, label: raised ? 'Platform' : 'Curb' }, { from: 0, to: BUS_FLOOR, x: 14.55, label: 'Bus floor' }],
  },
})

const rail: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
    { id: 'pl', type: 'platform', width: 8, z: RAIL_Z, warning: 'right', label: 'Platform' },
    { id: 'tr', type: 'track', width: 14, z: 0, label: 'Track' },
  ],
  things: [
    { id: 'pole', type: 'sign', x: 7, on: 'pl' },
    { id: 'train', type: 'train', x: 14 + GAP + 4.4, on: 'tr', floor: RAIL_Z + DIFF, label: 'Train' },
  ],
  people: [{ who: 'walker', x: 3, on: 'sw' }, { who: 'wheelchair', x: 10.4, on: 'pl', facing: 'right' }],
  detail: {
    x: 14.1,
    z: RAIL_Z - 0.05,
    radius: 0.7,
    label: 'The edge',
    spans: [{ from: 14, to: 14 + GAP, z: RAIL_Z - 0.25, label: 'Gap' }],
    heights: [{ from: RAIL_Z, to: RAIL_Z + DIFF, x: 14.45, label: 'Step' }],
  },
}

const curbStop: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
    { id: 'pl', type: 'grass', width: 8, z: 0.5, label: 'Grass' },
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parked cars', shortLabel: 'Parking' },
    { id: 'ln', type: 'road', width: 11, z: 0, label: 'Bus lane' },
    { id: 'l2', type: 'road', width: 10, z: 0, label: 'Other lane' },
  ],
  things: [
    { id: 'pole', type: 'sign', x: 12.2, on: 'pl' },
    { id: 'car-p', type: 'car', x: 18, on: 'pk' },
    { id: 'bus', type: 'bus', x: 22 + 0.2 + 4.25, on: 'ln', floor: BUS_FLOOR, label: 'Bus' },
    { id: 'car', type: 'car', x: 38, on: 'l2' },
  ],
  people: [{ who: 'wheelchair', x: 3.5, on: 'sw', facing: 'right' }, { who: 'walker', x: 9.5, on: 'pl', facing: 'right' }],
  heights: [{ id: 'step', x: 21.6, from: 0, to: BUS_FLOOR, label: 'Step up' }],
}

// ---- Top down: the same street seen from above. The bus runs toward the
// low end of x, so its doors are on the platform side.

const lane = (id: string, direction: 'inbound' | 'outbound', width: number, label?: string): Segment => ({ id, type: 'travel-lane', width, direction, label })

const busPlan = (raised: boolean): SiteConfig => {
  const areas: SiteArea[] = [
    { id: 'pl', type: 'walk', box: [14, 6, 50, 8], warning: raised ? ['down'] : undefined, label: raised ? 'Platform' : 'Boarding area', rank: 2 },
    { id: 'door', type: 'marked', box: [20.5, 6, 5, 8], label: 'Front door space, 8 by 5 ft', rank: 1 },
  ]
  return {
    kind: 'site',
    size: [80, 40],
    streets: [{
      id: 'st',
      along: 'x',
      at: 0,
      cast: 'none',
      segments: [
        { id: 'sw-l', type: 'sidewalk', width: 14 },
        lane('ln', 'inbound', 11, 'Bus lane'),
        lane('l2', 'outbound', 10),
        { id: 'sw-r', type: 'sidewalk', width: 5 },
      ],
    }],
    areas,
    things: [{ id: 'pole', type: 'sign', at: [17, 8] }],
    figures: [{ who: 'bus', at: [40, 14 + 0.2 + 4.25], turn: 90 }, { who: 'wheelchair', at: [23, 9] }, { who: 'walker', at: [45, 9] }],
    spans: [{ id: 'deep', from: [60, 6], to: [60, 14], label: 'Platform depth', rank: 1 }],
  }
}

const railPlan: SiteConfig = {
  kind: 'site',
  size: [80, 30],
  areas: [
    { id: 'sw', type: 'walk', box: [0, 0, 80, 6], label: 'Sidewalk' },
    { id: 'pl', type: 'walk', box: [4, 6, 72, 8], warning: ['down'], label: 'Platform', rank: 1 },
    { id: 'tr', type: 'track', box: [0, 14.3, 80, 8.7], label: 'Track' },
  ],
  things: [{ id: 'pole', type: 'sign', at: [8, 8] }],
  figures: [{ who: 'train', at: [46, 14 + GAP + 4.4], turn: 90 }, { who: 'wheelchair', at: [30, 10] }, { who: 'walker', at: [52, 3], turn: 90 }, { who: 'walker', at: [62, 9] }],
}

const curbPlan: SiteConfig = {
  kind: 'site',
  size: [80, 48],
  streets: [{
    id: 'st',
    along: 'x',
    at: 0,
    cast: 'none',
    segments: [
      { id: 'sw-l', type: 'sidewalk', width: 6 },
      { id: 'gr', type: 'furnishing', width: 8, label: 'Grass' },
      { id: 'pk', type: 'parking', width: 8, label: 'Parked cars' },
      lane('ln', 'inbound', 11, 'Bus lane'),
      lane('l2', 'outbound', 10),
      { id: 'sw-r', type: 'sidewalk', width: 5 },
    ],
  }],
  things: [{ id: 'pole', type: 'sign', at: [20, 10] }],
  figures: [
    { who: 'sedan', at: [8, 18], turn: 90 },
    { who: 'sedan', at: [27, 18], turn: 90 },
    { who: 'sedan', at: [48, 18], turn: 90 },
    { who: 'sedan', at: [68, 18], turn: 90 },
    { who: 'bus', at: [40, 22 + 0.2 + 4.25], turn: 90 },
    { who: 'walker', at: [23, 10] },
    { who: 'wheelchair', at: [14, 3] },
  ],
}

const commonway = (type: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { type }, config, cutaway, description, cite })

const data: ViewerData = {
  id: 'FAC-TPL-02',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
  ],
  facets: [{
    id: 'type',
    label: 'Kind of stop',
    default: 'bus-high',
    options: [
      { id: 'bus-high', label: 'Bus, nearly level' },
      { id: 'bus-curb', label: 'Bus, curb height' },
      { id: 'rail', label: 'Train, level' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Ordinary curb stop',
      shortLabel: 'Curb stop',
      description: 'A typical bus stop with only a sign on a pole in a grass strip. There is no boarding area. Parked cars line the curb, so the bus stops out in the lane. A rider walks between the parked cars, steps down into the road, then steps up into the bus. Someone using a wheelchair may not be able to reach the bus at all. This is an example of what goes wrong, not a standard. The sizes and heights drawn are typical.',
      config: curbPlan,
      cutaway: curbStop,
    },
    commonway('bus-high', busPlan(true), bus(9.5 * IN, true), 'A bus platform nearly level with the bus floor, 8 to 11 in above the road. It suits stops where buses can reliably pull in close. The bus stops in its lane and drives straight up to the platform, with no parked cars in the way. A warning strip 2 ft deep runs along the whole edge, so people who are blind can feel where the platform ends. At the front door, a clear space 8 ft deep and 5 ft along the curb gives a wheelchair room to board. A sidewalk runs behind. The transit agency confirms the height fits its buses. The drawn heights and platform length are typical.', [2, 3]),
    commonway('bus-curb', busPlan(false), bus(0.5, false), 'A bus stop at ordinary curb height, 4 to 6 in, for places where buses can\'t reliably pull in close. The bus floor sits higher than the curb, so riders step up to get on. The bus may stop a little away from the curb. The boarding area is at least 8 ft deep and 5 ft along the curb, at the front door. This is not a raised platform, so no warning strip is drawn along the edge. A sidewalk joins the boarding area. The transit agency confirms the height fits its buses. The heights and length drawn are typical.', [2, 3]),
    commonway('rail', railPlan, rail, 'A train platform level with the train floor, so riders roll or walk straight on. In new stations, new rapid rail cars and level-boarding light rail cars are designed to leave a gap of no more than 3 in and a height difference of no more than 5/8 in. Both are drawn at those limits. A warning strip 2 ft deep runs along the whole edge of the platform. Where level boarding isn\'t possible at an older station, a short raised platform, lift, ramp or bridge plate can bridge the gap. The platform height and size drawn are those of a typical low-floor light rail stop.', [1, 3, 6]),
  ],
}

export default data
