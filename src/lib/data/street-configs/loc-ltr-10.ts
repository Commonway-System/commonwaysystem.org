import type { Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Local Transit, LOC-LTR-10.
// Citation numbers are this page's own References. Sourced roadway widths:
//   Baseline: FHWA lists 8 to 10 ft lanes for Local streets [4]; drawn at 10.
//   NACTO: one 11 ft lane each way on a bus route [5]; speed cushions [1].
//   Commonway System (docs/decisions.md, 2026-12-29): 22 ft, slowing features
//     every 200 to 250 ft (drawn 210 ft apart), the bus stopped 59 ft before a
//     crossing where cars can pass it (one agency's figure [12]).
//   Dutch: 6.50 m (21.3 ft) where buses need it [3].
// The boarding area is 8 by 5 ft at the door [13]; the strip is paved for the
// whole 40 ft stop, which with the sidewalk gives 12 ft. The 6 ft sidewalk and
// strip are Default Local's, on every rung. Not sourced, drawn as typical: where
// the stop, crosswalk and cushions sit, the shelter, and tree spacing.
// The bus travels left to right: its front is at 125 ft and the crosswalk's edge at 185.
// No Complete Streets rung: Minneapolis's width comes to the same street as NACTO's.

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

const STOP = 'The bus stops in its lane, at the curb. The planted strip on that side is paved over the 40 ft length of the stop, so there is room for the 8 by 5 ft clear space at the front door.'
const SIDES = 'On each side are a 6 ft planted strip with trees and a 6 ft sidewalk, the Default Local widths.'

const dutch: StreetConfig = { ...street(10.65, false), features: [] }

const data: ViewerData = {
  id: 'LOC-LTR-10',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A Local street with a bus route and no special design for it: one 10 ft lane each way, the wide end of the 8 to 10 ft FHWA lists as typical. ${STOP} That clear space is federal law today. ${SIDES} There is no center line and there are no slowing features. Right of way: 44 ft.`,
      cite: [4, 13],
      config: street(10, false),
    },
    {
      id: 'nacto',
      description: `The baseline street, changed only where NACTO's guides say so. The lanes widen to 11 ft, its width for bus routes, and speed cushions sized so buses can straddle them slow the cars. ${STOP} ${SIDES} Right of way: 46 ft.`,
      cite: [1, 5, 11],
      config: street(11, true),
    },
    {
      id: 'commonway',
      description: `A Local street with a bus route, at 20 mph and up to 2,000 vehicles a day. The roadway is 22 ft curb to curb, two 11 ft halves with no center line, so two buses can pass slowly. Speed cushions 210 ft apart slow cars, while a bus straddles them. ${STOP} The stop is 60 ft before the crosswalk, because a car can pass the stopped bus here and its driver needs to see people crossing. The 59 ft rule behind that comes from one transit agency. ${SIDES} Any parking goes in bays outside the 22 ft; none is drawn. Right of way: 46 ft.`,
      cite: [12, 13],
      config: street(11, true),
    },
    {
      id: 'dutch',
      description: `A Dutch access street at 30 km/h (19 mph) that carries buses: 6.50 m (21.3 ft) of roadway, drawn as two halves with no line between them. ${STOP} ${SIDES} The stop's layout and the side widths are the ones used on this page's other drawings, not Dutch figures. No crossing or slowing feature is drawn. Right of way: 45.3 ft.`,
      cite: [3],
      config: dutch,
    },
  ],
}

export default data
