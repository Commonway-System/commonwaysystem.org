import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { arterialSide, drivableEdge } from './art-def-01'

// One-Way Street, ART-OWS-06.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline: Oregon DOT's downtown half section [22], mirrored: frontage 2,
//     sidewalk 8, furnishing 6, curb 0.5, separated bike lane 7, bike buffer 2,
//     11 ft lanes, two general lanes. It draws no lane against the cars.
//   NACTO: from the baseline, only what NACTO changes: 10 ft lanes and an 11 ft
//     bus lane [7]; protected lanes [9]; a raised left lane keeps bikes clear of
//     buses [2].
//   Complete Streets (a city guide): Minneapolis, Figure 2.9.1, 80 ft [3], each
//     2 ft gutter folded into the lane beside it.
//   Commonway System (docs/decisions.md, 2026-12-29): 10 ft lanes, 11 ft for a
//     bus lane [7]; two general lanes at most; a 7 ft protected bike lane on
//     each side, one against the cars [8]; 25 mph, 20 on the busiest.
//     With one lane, a 4 ft drivable edge makes 14 ft clear for fire trucks. The 8 ft sidewalk is Default
//     Arterial's Urban width.
//   "Dutch" rung: no Dutch street of this kind was found. Gothersgade,
//     Copenhagen, the section without parking [23] [24]: widths measured from
//     the city's drawing, to about half a foot.
// Not sourced, drawn as typical: the Commonway 6 ft planted strip, tree and
// light spacing, the posts in the baseline buffer, and where the crossing sits.
// The Commonway sides come from Default Arterial, so the two can't drift apart.

type Lanes = 'one' | 'bus' | 'two'
type Side = 'l' | 'r'

const TEXT: Record<Lanes, string> = {
  one: 'One 10 ft lane carries all the cars.',
  bus: 'One 10 ft lane carries the cars, and an 11 ft lane beside it is for buses.',
  two: 'Two 10 ft lanes carry the cars, the most a One-Way Street gets.',
}

const sections = [
  { id: 'midblock', label: 'Midblock', at: 80 },
  { id: 'crossing', label: 'At the crosswalk', at: 200 },
]
const street = (segments: Segment[], signal = false): StreetConfig => ({
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments,
  features: [
    { id: 'xw', type: 'crosswalk', at: 200, length: 10, detectableWarnings: true },
    ...(signal ? [{ id: 'sg', type: 'signal' as const, at: 200 }] : []),
  ],
  sections,
})
const rightOfWay = (c: StreetConfig) => `Right of way: ${Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10} ft.`
const lane = (id: string, width: number): Segment => ({ id, type: 'travel-lane', width, direction: 'outbound' })
const busLane = (width: number): Segment => ({ id: 'tl', type: 'transit-lane', width, direction: 'outbound', label: 'Bus lane' })

function entry(lanes: Lanes): ConfigEntry {
  const single = lanes === 'one'
  const config = street([
    ...arterialSide('l', { bikes: 'inbound', bikeLabel: 'Raised bike lane, against the cars' }),
    ...(single ? [drivableEdge('de', 10)] : []),
    lane('ln-1', 10),
    ...(lanes === 'two' ? [lane('ln-2', 10)] : []),
    ...(lanes === 'bus' ? [busLane(11)] : []),
    ...arterialSide('r', { bikes: 'outbound' }),
  ], !single)
  // People cross the drivable edge; they don't wait on it.
  if (single)
    config.features = config.features?.map(f => f.id === 'xw' ? { ...f, across: ['bk-l', 'de', 'ln-1', 'bk-r'] } : f)
  return {
    id: 'commonway',
    description: `A one-way Arterial in an Urban place, at 25 mph (20 on the busiest shopping streets). ${TEXT[lanes]} On each side are a 6 ft planted strip with trees, a 7 ft one-way bike lane raised partway, and an 8 ft sidewalk. The left bike lane runs against the cars, so people can ride both ways. Markings and signs at every corner and driveway, not drawn, warn drivers. ${single
      ? 'The marked crosswalk crosses a single lane. Beside it, a 4 ft paved edge with a low sloped curb gives fire trucks 14 ft clear to get past a stopped car, and the fire department has to agree in writing.'
      : 'The crosswalk has a traffic signal, because with two lanes going the same way, one driver can stop while the next does not. Bike signals face both ways.'} There is no parking. ${rightOfWay(config)}`,
    cite: [1, 7, 8, ...(single ? [25] : [])],
    config,
    when: { lanes },
  }
}

// Oregon DOT's half section, mirrored. Both bike lanes run with the cars.
const oregonSide = (s: Side, buffer: 'bollard' | 'barrier', raised = false): Segment[] => {
  const strips: Segment[] = [
    { id: `fr-${s}`, type: 'frontage-zone', width: 2 },
    { id: `sw-${s}`, type: 'sidewalk', width: 8 },
    { id: `fs-${s}`, type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }, { type: 'street-light', spacing: 60, start: 15 }] },
    { id: `cb-${s}`, type: 'curb', width: 0.5 },
    { id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: 'outbound', ...(raised ? { level: 'intermediate' as const, label: 'Raised bike lane', shortLabel: 'Bike lane' } : {}) },
    { id: `bf-${s}`, type: 'buffer', width: 2, items: [buffer === 'barrier' ? { type: 'barrier' } : { type: 'bollard', spacing: 10 }] },
  ]
  return s === 'l' ? strips : strips.reverse()
}
const oregon = street([...oregonSide('l', 'bollard'), lane('ln-1', 11), lane('ln-2', 11), ...oregonSide('r', 'bollard')])
const nacto = street([...oregonSide('l', 'barrier', true), lane('ln-1', 10), busLane(11), ...oregonSide('r', 'barrier')])

const minneapolis = street([
  { id: 'sw-l', type: 'sidewalk', width: 10 },
  { id: 'fs-l', type: 'furnishing', width: 7, label: 'Boulevard', items: [{ type: 'tree', spacing: 30 }, { type: 'street-light', spacing: 60, start: 15 }] },
  { id: 'bk-l', type: 'protected-bike-lane', width: 10, direction: 'both', level: 'sidewalk', label: 'Two-way bike lane', shortLabel: 'Bike lane' },
  { id: 'bf-l', type: 'furnishing', width: 2, label: 'Planted buffer', shortLabel: 'Buffer' },
  lane('ln-1', 12),
  lane('ln-2', 10),
  busLane(12),
  { id: 'fs-r', type: 'furnishing', width: 7, label: 'Boulevard', items: [{ type: 'tree', spacing: 30, start: 15 }, { type: 'street-light', spacing: 60 }] },
  { id: 'sw-r', type: 'sidewalk', width: 10 },
], true)

// Cars go the same way as in the other drawings; the city's drawing is turned to match.
const copenhagen = street([
  { id: 'sw-l', type: 'sidewalk', width: 10.5 },
  { id: 'bk-l', type: 'protected-bike-lane', width: 7.9, direction: 'inbound', level: 'intermediate', surface: 'asphalt', label: 'Bike track, against the cars', shortLabel: 'Bike track' },
  lane('ln-1', 10.5),
  { id: 'bk-r', type: 'protected-bike-lane', width: 8.2, direction: 'outbound', level: 'intermediate', surface: 'asphalt', label: 'Bike track', shortLabel: 'Bike track' },
  { id: 'sw-r', type: 'sidewalk', width: 9.8 },
])

const data: ViewerData = {
  id: 'ART-OWS-06',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'lanes',
      label: 'Lanes',
      default: 'bus',
      options: [
        { id: 'one', label: 'One general lane', advice: 'preferred' },
        { id: 'bus', label: 'One general, one bus', advice: 'preferred' },
        { id: 'two', label: 'Two general, the most' },
      ],
      why: { href: '#keeping-speeds-down', label: 'More on speed and lanes' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A one-way downtown street from Oregon DOT's state highway manual, which draws one half; here it is mirrored. Two 11 ft lanes go the same way. On each side, from the property line: a 2 ft frontage zone, an 8 ft sidewalk, a 6 ft furnishing strip with trees, a 0.5 ft curb, a 7 ft separated bike lane and a 2 ft buffer. Both bike lanes run with the cars, and the manual draws none against them. Its target speed is 20 to 25 mph. The posts and crosswalk are typical. ${rightOfWay(oregon)}`,
      cite: [22],
      config: oregon,
    },
    {
      id: 'nacto',
      description: `The baseline street, changed only where NACTO's guides say so. The general lane narrows to 10 ft, and the second general lane becomes an 11 ft bus lane. The bike lanes are protected by 2 ft buffers with barriers, and the left one is raised to keep riders clear of bus conflicts. Both run with the cars. Each side keeps its 2 ft frontage zone, 8 ft sidewalk, 6 ft furnishing strip with trees, 0.5 ft curb and 7 ft bike lane. ${rightOfWay(nacto)}`,
      cite: [2, 7, 9],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Minneapolis's one-way Downtown Core street with a bus lane, at 25 mph. From one side: a 10 ft sidewalk, a 7 ft planted boulevard, a 10 ft two-way bike lane at sidewalk level, a 2 ft planted buffer, two lanes of 12 and 10 ft going the same way, a 12 ft red bus lane, a 7 ft boulevard and a 10 ft sidewalk. The city's 2 ft gutters are counted in the lanes beside them. A signal controls the crosswalk. ${rightOfWay(minneapolis)}`,
      cite: [3],
      config: minneapolis,
    },
    entry('one'),
    entry('bus'),
    entry('two'),
    {
      id: 'dutch',
      label: 'Danish practice (no Dutch match found)',
      shortLabel: 'Danish',
      description: `No Dutch street of this kind was found. This one is in Denmark: Gothersgade in Copenhagen, the city's design approved in 2012, at its section without parking; widths are measured from the city's drawing, to about half a foot. From one side: a 10.5 ft (3.2 m) sidewalk, a 7.9 ft (2.4 m) bike track against the cars, one 10.5 ft (3.2 m) car lane, an 8.2 ft (2.5 m) bike track with the cars and a 9.8 ft (3.0 m) sidewalk. No speed is printed. The crosswalk is typical. ${rightOfWay(copenhagen)}`,
      cite: [23, 24],
      config: copenhagen,
    },
  ],
}

export default data
