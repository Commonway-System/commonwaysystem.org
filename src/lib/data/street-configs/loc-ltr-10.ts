import type { Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Local Transit, LOC-LTR-10.
// Citation numbers are this page's own References. Widths by rung.
//   baseline: TxDOT Table 5-1, urban local street [20]: 6 sidewalk, 4 planted (a
//     10 ft border less the sidewalk, worked out), 9 curb parking, two 11 ft
//     lanes, 9, 4, 6. It is not a bus street. No parking at the stop.
//   nacto: the baseline with 8 ft parking lanes (NACTO gives 7 to 9 [5]), 11 ft
//     lanes on a bus route [5], a boarding bulb [21] with the bus stopped in its
//     lane, far side of the crossing, 10 ft clear of it [17], cushions [1].
//     8 + 11 + 11 + 8 is the 38 ft of its Enhanced Neighborhood Transit Street [1].
//   complete-streets: Minneapolis city guide, Urban Neighborhood Connector,
//     Figure 2.4.1 [22], all sourced, 55 ft. The 2 ft gutter is folded into the
//     lane beside it. At the stop: 11.5 bus stop, 1 ft hardened center line.
//   commonway (docs/decisions.md): 22 ft, slowing features every 200 to 250 ft
//     (drawn 210 ft apart), the bus stopped 59 ft before a crossing where cars
//     can pass it (one agency's figure [12]). The 6 ft sidewalk and planted
//     strip are Default Local's.
//   dutch: Lochem's section for a residential street with a bus route [23]:
//     2.00 m, 6.00 m, 2.00 m. No stop layout is drawn on it.
// The boarding area is 8 by 5 ft at the door [13]. Typical on every rung: where
// the stop, crosswalk and cushions sit, the shelter, and tree spacing.
// The bus travels left to right.

type Side = 'l' | 'r'
const verge = (s: Side): Segment[] => [
  { id: `sw-${s}`, type: 'sidewalk', width: 6 },
  { id: `fs-${s}`, type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30, start: 15 }] },
]
const cushions: StreetFeature[] = [30, 240].map((at, k) => ({ id: `sc-${k}`, type: 'speed-cushion', at, elementId: 'ELM-VSC-06' }))

function street(lane: number, slowed: boolean): StreetConfig {
  return {
    kind: 'street',
    frontage: { left: 'lawn', right: 'lawn' },
    segments: [
      ...verge('l'),
      { id: 'ln-l', type: 'travel-lane', width: lane, direction: 'inbound', marking: 'none' },
      { id: 'ln-r', type: 'travel-lane', width: lane, direction: 'outbound', marking: 'none', vehicle: 'bus' },
      { id: 'ba-r', type: 'sidewalk', width: 0, label: 'Boarding area', shortLabel: 'Boarding' },
      ...verge('r').reverse(),
    ],
    length: 260,
    overrides: [{ id: 'bs', type: 'curb-extension', from: 85, to: 125, taper: 1, widths: { 'fs-r': 0, 'ba-r': 6 }, label: 'Bus stop' }],
    features: [
      ...(slowed ? cushions : []),
      { id: 'xw', type: 'crosswalk', at: 190, length: 10, detectableWarnings: true },
    ],
    sections: [
      { id: 'stop', label: 'At the bus stop', at: 105 },
      { id: 'midblock', label: 'Midblock', at: 60 },
    ],
  }
}

const trees = (s: Side, width: number): Segment => ({ id: `fs-${s}`, type: 'furnishing', width, items: [{ type: 'tree', spacing: 30, start: 15 }] })
const walk = (s: Side, width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width })
const boarding: Segment = { id: 'ba-r', type: 'sidewalk', width: 0, label: 'Boarding area', shortLabel: 'Boarding' }
const lawns = { left: 'lawn', right: 'lawn' } as const
/** The stop first, so it is the cross-section a reader sees. */
const cuts = (stop: number) => [{ id: 'stop', label: 'At the bus stop', at: stop }, { id: 'midblock', label: 'Midblock', at: 160 }]

// TxDOT's urban local street. At the stop the curb lane holds no parked cars and the bus pulls into it.
const baseline: StreetConfig = {
  kind: 'street',
  frontage: lawns,
  segments: [
    walk('l', 6), trees('l', 4), { id: 'pk-l', type: 'parking', width: 9, marking: 'stalls' },
    { id: 'ln-l', type: 'travel-lane', width: 11, direction: 'inbound' },
    { id: 'ln-r', type: 'travel-lane', width: 11, direction: 'outbound' },
    { id: 'bz-r', type: 'travel-lane', width: 0, direction: 'outbound', marking: 'none', vehicle: 'bus', label: 'Bus stop, no parking', shortLabel: 'Bus stop' },
    { id: 'pk-r', type: 'parking', width: 9, marking: 'stalls' },
    boarding, trees('r', 4), walk('r', 6),
  ],
  length: 260,
  overrides: [
    { id: 'bz', type: 'turn-pocket', from: 75, to: 135, taper: 10, widths: { 'pk-r': 0, 'bz-r': 9 }, label: 'No parking' },
    { id: 'bs', type: 'curb-extension', from: 85, to: 125, taper: 1, widths: { 'fs-r': 0, 'ba-r': 4 }, label: 'Bus stop' },
  ],
  features: [{ id: 'xw', type: 'crosswalk', at: 190, length: 10, detectableWarnings: true }],
  sections: cuts(105),
}

// NACTO: a boarding bulb across the parking lane, past the crossing.
const nacto: StreetConfig = {
  kind: 'street',
  frontage: lawns,
  segments: [
    walk('l', 6), trees('l', 4), { id: 'pk-l', type: 'parking', width: 8, marking: 'stalls' },
    { id: 'ln-l', type: 'travel-lane', width: 11, direction: 'inbound', marking: 'none' },
    { id: 'ln-r', type: 'travel-lane', width: 11, direction: 'outbound', marking: 'none', vehicle: 'bus' },
    { id: 'pk-r', type: 'parking', width: 8, marking: 'stalls' },
    boarding, trees('r', 4), walk('r', 6),
  ],
  length: 260,
  overrides: [{ id: 'bs', type: 'curb-extension', from: 80, to: 120, taper: 4, widths: { 'pk-r': 0, 'fs-r': 0, 'ba-r': 12 }, label: 'Bus stop', elementId: 'ELM-CBE-02' }],
  features: [...cushions.map(c => ({ ...c, across: ['ln-l', 'ln-r'] })), { id: 'xw', type: 'crosswalk', at: 65, length: 10, detectableWarnings: true }],
  sections: cuts(100),
}

// Minneapolis, Urban Neighborhood Connector. Parking on one side only.
const city: StreetConfig = {
  kind: 'street',
  frontage: lawns,
  segments: [
    walk('l', 6), trees('l', 6.5),
    { id: 'ln-l', type: 'travel-lane', width: 12, direction: 'inbound' },
    { id: 'cl', type: 'curb', width: 0, label: 'Hardened center line', shortLabel: 'Center line' },
    { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound', vehicle: 'bus' },
    { id: 'pk-r', type: 'parking', width: 8, marking: 'none' },
    boarding, trees('r', 6.5), walk('r', 6),
  ],
  length: 260,
  overrides: [
    { id: 'bs', type: 'curb-extension', from: 80, to: 120, taper: 4, widths: { 'pk-r': 0, 'fs-r': 0, 'ba-r': 11.5, 'ln-r': 12 }, label: 'Bus stop' },
    { id: 'hc', type: 'median-start', from: 70, to: 130, taper: 4, widths: { 'cl': 1 }, label: 'Hardened center line' },
    { id: 'cx', type: 'curb-extension', from: 58, to: 72, taper: 4, widths: { 'pk-r': 0, 'fs-r': 14.5 }, label: 'Curb extension' },
  ],
  features: [{ id: 'xw', type: 'crosswalk', at: 65, length: 10, detectableWarnings: true }],
  sections: cuts(100),
}

// Lochem: sidewalk, shared roadway, sidewalk.
const dutch: StreetConfig = {
  kind: 'street',
  frontage: lawns,
  segments: [
    walk('l', 6.6),
    { id: 'ln-l', type: 'travel-lane', width: 9.85, direction: 'inbound', marking: 'none' },
    { id: 'ln-r', type: 'travel-lane', width: 9.85, direction: 'outbound', marking: 'none', vehicle: 'bus' },
    walk('r', 6.6),
  ],
  length: 260,
  // A label only: nothing changes shape where the bus stops.
  overrides: [{ id: 'bs', type: 'curb-extension', from: 85, to: 125, widths: { 'ln-r': 9.85 }, label: 'Bus stop' }],
  sections: cuts(105),
}

const STOP = 'The bus stops in its lane, at the curb. The planted strip on that side is paved over the 40 ft length of the stop, so there is room for the 8 by 5 ft clear space at the front door.'

const data: ViewerData = {
  id: 'LOC-LTR-10',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'baseline',
      description: 'A substitute: the Texas transportation department\'s ordinary urban local street, not a bus street. It shows what a bus route gets with no special design. From one side to the other: a 6 ft sidewalk, a 4 ft planted strip, 9 ft of curb parking, two 11 ft lanes, 9 ft of parking, 4 ft of planting and a 6 ft sidewalk. Speed is 25 to 30 mph. At the stop nobody parks, the bus pulls to the curb, and the planted strip is paved for the 8 by 5 ft clear space at the door. The crosswalk is painted and nothing slows cars. Right of way: 60 ft.',
      cite: [13, 20],
      config: baseline,
    },
    {
      id: 'nacto',
      description: 'The baseline street, changed only where NACTO\'s guides say so. From one side to the other: a 6 ft sidewalk, 4 ft of planting, 8 ft of parking, two 11 ft lanes, 8 ft of parking, 4 ft of planting and a 6 ft sidewalk. Curb to curb is 38 ft, matching NACTO\'s Enhanced Neighborhood Transit Street, whose 62 ft right of way is wider than this one. A boarding bulb reaches across the parking lane, so the bus stops in its lane, just past the crosswalk and 10 ft clear of it. Speed cushions that buses straddle slow cars. Right of way: 58 ft.',
      cite: [1, 5, 17, 21],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: 'A city guide, not Complete Streets coalition policy: Minneapolis\'s Urban Neighborhood Connector, its neighborhood type that often carries buses, at 25 mph. At the stop, from one side to the other: a 6 ft sidewalk, 6.5 ft of planting, a 12 ft lane, a 1 ft hardened center line that stops cars passing, a 12 ft lane where the bus stops, an 11.5 ft stop and shelter area and a 6 ft sidewalk. Midblock the right side has a 10 ft lane, 8 ft of parking and 6.5 ft of planting. Lane widths include 2 ft gutters. A curb extension narrows the crosswalk. Right of way: 55 ft.',
      cite: [22],
      config: city,
    },
    {
      id: 'commonway',
      description: `A Local street with a bus route, at 20 mph and up to 2,000 vehicles a day. From one side to the other: a 6 ft sidewalk, a 6 ft planted strip with trees, two 11 ft halves of roadway with no center line, so two buses can pass slowly, a 6 ft planted strip and a 6 ft sidewalk. Speed cushions 210 ft apart slow cars, while a bus straddles them. ${STOP} The stop is 60 ft before the crosswalk, so a driver passing the bus can see people crossing. The 59 ft rule behind that comes from one transit agency. Parking, where wanted, goes in bays outside the 22 ft; none is drawn. Right of way: 46 ft.`,
      cite: [12, 13],
      config: street(11, true),
    },
    {
      id: 'dutch',
      description: 'The Dutch municipality of Lochem\'s published section for a residential street with a bus route. From one side to the other: a 6.6 ft (2.00 m) sidewalk, a 19.7 ft (6.00 m) roadway shared with bikes and drawn with no center line, its stated minimum, and a 6.6 ft (2.00 m) sidewalk. The bus stops in the lane. The national guide asks 21.3 ft (6.50 m) on an important bus route, so busier routes are wider than this. The section is undated and shows no stop layout, crossing or slowing feature, so none is drawn. Speed is 30 km/h (19 mph). Right of way: 32.9 ft (10.00 m).',
      cite: [3, 23],
      config: dutch,
    },
  ],
}

export default data
