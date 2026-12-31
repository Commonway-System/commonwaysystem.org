import type { ConfigEntry, Segment, ShapeOverride, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'
import { drivableEdge } from './art-def-01'

// Arterial Transit, ART-ATR-04.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline: Utah Transit Authority's center-running drawing [23]: two general
//     lanes each way, 2 ft buffer, 12 ft bus lanes, 14 ft center platform,
//     12 in high. Widths UTA doesn't give are Florida DOT's: 10 ft lanes [24],
//     6 ft sidewalk [25], 7 ft buffered bike lane, drawn 5 + 2 [26]. Worked
//     out: the 6 ft planted strip is Florida's 12 ft border less the sidewalk.
//   NACTO: Los Angeles Metro's center-lane layout [27] with NACTO's widths
//     (11 ft bus lanes [12], 10 ft lanes [28], 7 ft bike lanes [29], 15 ft
//     sidewalk zone worked out from 150 ft right of way and 120 ft roadway [9]).
//     Metro's parking is left out. Split 12 by 150 ft platforms are Metro's.
//     The 9 + 6 ft split of the sidewalk zone and the 2 ft separator are typical.
//   Complete Streets (a city guide): Raleigh's Busway 2-Lane [30], 126 ft, all
//     sourced. It draws no station.
//   Commonway System (docs/decisions.md): 8 ft sidewalk, 7 ft bike lane, 10 ft
//     lanes, 4 ft drivable edge [32], 10 ft side median or platform, 12 ft bus
//     lanes. Shared platform 14 ft and 2 ft separator; side lanes with the
//     Urban bus stop rule. The 6 ft planted strip, 65 ft platforms (one 60 ft
//     bus), tree spacing and shelters are drawn sizes.
//   Dutch: Amsterdam's Amstelveenseweg, profile 3 [31], with Utrecht's standard
//     platform (3.00 m wide, 60 m long, 18 cm high) [10]. Where the platform and
//     crossing sit is the drawing's own choice; Amsterdam drew neither here.

type Side = 'l' | 'r'
const dir = (s: Side) => s === 'l' ? 'inbound' as const : 'outbound' as const
const mirror = (s: Side, strips: Segment[]) => s === 'l' ? strips : strips.reverse()
const light = { type: 'street-light', spacing: 60, start: 15 } as const
const planted = (id: string, width: number, spacing = 30): Segment =>
  ({ id, type: 'furnishing', width, items: [{ type: 'tree', spacing }, light] })
const sidewalk = (s: Side, width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width })
const bikeLane = (s: Side, width: number): Segment =>
  ({ id: `bk-${s}`, type: 'protected-bike-lane', width, direction: dir(s), level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane', elementId: 'ELM-PBL-37' })
const lane = (id: string, s: Side, width: number): Segment => ({ id, type: 'travel-lane', width, direction: dir(s) })
const busLane = (s: Side, width: number): Segment => ({ id: `tr-${s}`, type: 'transit-lane', width, direction: dir(s), vehicle: 'bus', label: 'Bus lane' })
/** Zero wide except where an override opens it. `at` puts a shelter there. */
const platform = (id: string, label: string, at?: number, width = 0): Segment =>
  ({ id, type: 'platform', width, label, shortLabel: 'Platform', ...(at ? { items: [{ type: 'transit-shelter' as const, spacing: 1000, start: at }] } : {}) })
const median = (id: string, width: number, label = 'Median'): Segment =>
  ({ id, type: 'median', width, label, shortLabel: 'Median', items: [{ type: 'tree', spacing: 30, start: 15 }] })
const stop = (id: string, from: number, to: number, widths: Record<string, number>, label = 'Station'): ShapeOverride =>
  ({ id, type: 'platform', from, to, taper: 2, widths, label })
const crossing = (at: number): StreetFeature => ({ id: 'xw', type: 'crosswalk', at, length: 10, detectableWarnings: true })
const signal = (at: number): StreetFeature => ({ id: 'sig', type: 'signal', at })
const total = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10
const buildings = { left: 'buildings', right: 'buildings' } as const

// Baseline: UTA's drawing, Florida's widths for the strips it doesn't dimension.
const utaSide = (s: Side): Segment[] => mirror(s, [
  sidewalk(s, 6),
  planted(`fs-${s}`, 6),
  { id: `bk-${s}`, type: 'bike-lane', width: 5, direction: dir(s), surface: 'asphalt', label: 'Painted bike lane', shortLabel: 'Bike lane' },
  { id: `bf-${s}`, type: 'buffer', width: 2, label: 'Painted buffer', shortLabel: 'Buffer' },
  lane(`lx-${s}`, s, 10),
  lane(`ln-${s}`, s, 10),
  { id: `bb-${s}`, type: 'buffer', width: 2, label: 'Painted buffer', shortLabel: 'Buffer' },
  busLane(s, 12),
])
const baseline: StreetConfig = {
  kind: 'street',
  frontage: buildings,
  length: 300,
  segments: [...utaSide('l'), platform('pf-c', 'Center platform', 200), ...utaSide('r')],
  overrides: [stop('st', 165, 230, { 'pf-c': 14 })],
  features: [crossing(150)],
  sections: [
    { id: 'station', label: 'At a station', at: 200 },
    { id: 'crossing', label: 'At the crosswalk', at: 150 },
    { id: 'midblock', label: 'Between stations', at: 270 },
  ],
}

// NACTO: Metro's layout, NACTO's widths, split platforms past the crossing.
const metroSide = (s: Side): Segment[] => mirror(s, [
  sidewalk(s, 9),
  planted(`fs-${s}`, 6),
  bikeLane(s, 7),
  { id: `bf-${s}`, type: 'buffer', width: 2 },
  lane(`lx-${s}`, s, 10),
  lane(`ln-${s}`, s, 10),
  { id: `bb-${s}`, type: 'divider', width: 2, surface: 'concrete', label: 'Separator' },
  platform(`pf-${s}`, 'Station platform', s === 'l' ? 180 : 360),
  busLane(s, 11),
])
const nacto: StreetConfig = {
  kind: 'street',
  frontage: buildings,
  length: 470,
  segments: [...metroSide('l'), ...metroSide('r')],
  overrides: [
    stop('st-l', 108, 258, { 'bb-l': 0, 'pf-l': 12 }),
    stop('st-r', 282, 432, { 'bb-r': 0, 'pf-r': 12 }),
  ],
  features: [crossing(270), signal(270)],
  sections: [
    { id: 'station', label: 'At a station', at: 360 },
    { id: 'crossing', label: 'At the crosswalk', at: 270 },
    { id: 'midblock', label: 'Between stations', at: 455 },
  ],
}

// Raleigh, Busway 2-Lane. 40 ft tree spacing, no station drawn.
const raleighSide = (s: Side): Segment[] => mirror(s, [
  { id: `mt-${s}`, type: 'frontage-zone', width: 1, label: 'Maintenance strip', shortLabel: 'Strip' },
  sidewalk(s, 6),
  { id: `fs-${s}`, type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 40 }] },
  bikeLane(s, 5),
  { id: `bf-${s}`, type: 'buffer', width: 3.5, level: 'sidewalk', surface: 'pavers' },
  { id: `cb-${s}`, type: 'curb', width: 2.5, label: 'Curb and gutter', shortLabel: 'Curb' },
  lane(`ln-${s}`, s, 11),
  { id: `md-${s}`, type: 'median', width: 16, label: 'Median', items: [{ type: 'tree', spacing: 40, start: 20 }] },
  { ...busLane(s, 12), label: 'Busway' },
])
const raleigh: StreetConfig = {
  kind: 'street',
  frontage: buildings,
  length: 300,
  segments: [...raleighSide('l'), ...raleighSide('r')],
  features: [crossing(150)],
  sections: [{ id: 'midblock', label: 'Midblock', at: 80 }, { id: 'crossing', label: 'At the crosswalk', at: 150 }],
}

// Commonway: three places for the bus lanes, one or two general lanes.
type Where = 'center' | 'shared' | 'side'
type Lanes = 'one' | 'two'
const WHERE: Where[] = ['center', 'shared', 'side']
const LANES: Lanes[] = ['one', 'two']

/** Also used by Freeway removal (RFT-NET-05). */
export function commonwayStreet(where: Where, lanes: Lanes): StreetConfig {
  const general = (s: Side): Segment[] => lanes === 'one'
    ? [lane(`ln-${s}`, s, 10)]
    : mirror(s, [lane(`lx-${s}`, s, 10), lane(`ln-${s}`, s, 10)])
  const side = (s: Side): Segment[] => {
    const start = [sidewalk(s, 8), bikeLane(s, 7), planted(`fs-${s}`, 6)]
    if (where === 'side') {
      return mirror(s, [start[0], start[1], start[2], platform(`pf-${s}`, 'Boarding island', s === 'l' ? 100 : 200), busLane(s, 12), ...general(s)])
    }
    const edge = lanes === 'one' ? [drivableEdge(`de-${s}`, 10)] : []
    return mirror(s, where === 'center'
      ? [...start, ...general(s), ...edge, median(`md-${s}`, 10), platform(`pf-${s}`, 'Station platform', s === 'l' ? 100 : 200), busLane(s, 12)]
      : [...start, ...general(s), { id: `dv-${s}`, type: 'divider', width: 2, surface: 'concrete', label: 'Separator' }, busLane(s, 12)])
  }
  const middle: Segment[] = where === 'shared'
    ? [median('md-c', 14, 'Center median'), platform('pf-c', 'Shared platform', 200)]
    : where === 'side' ? [median('md-c', 10, 'Center median')] : []
  const segments = [...side('l'), ...middle, ...side('r')]
  const overrides: ShapeOverride[] = where === 'center'
    ? [
        stop('st-l', 70, 144, { 'md-l': 0, 'pf-l': 10 }),
        stop('st-r', 156, 230, { 'md-r': 0, 'pf-r': 10 }),
      ]
    : where === 'shared'
      ? [stop('st', 156, 230, { 'md-c': 0, 'pf-c': 14 })]
      : [
          stop('st-l', 70, 135, { 'fs-l': 0, 'pf-l': 10, 'bk-l': 5, 'md-c': 8 }),
          stop('st-r', 165, 230, { 'fs-r': 0, 'pf-r': 10, 'bk-r': 5, 'md-c': 8 }),
        ]
  // Crossings from the sidewalk to a side-lane boarding island, over the bike lane.
  const islandCrossings: StreetFeature[] = where === 'side'
    ? ([['l', 78], ['l', 127], ['r', 173], ['r', 222]] as const).map(([s, at], k) =>
        ({ id: `ix-${k}`, type: 'raised-crosswalk', at, length: 8, across: [`bk-${s}`], detectableWarnings: true }))
    : []
  return {
    kind: 'street',
    frontage: buildings,
    length: 300,
    segments,
    overrides,
    features: [
      // People wait only on medians and platforms, never on a drivable edge.
      { ...crossing(150), across: segments.filter(s => !['sidewalk', 'furnishing', 'median', 'platform'].includes(s.type)).map(s => s.id) },
      signal(150),
      ...islandCrossings,
    ],
    sections: [
      { id: 'station', label: 'At a station', at: 200 },
      { id: 'crossing', label: 'At the crosswalk', at: 150 },
      { id: 'midblock', label: 'Between stations', at: 270 },
    ],
  }
}

function commonway(where: Where, lanes: Lanes): ConfigEntry {
  const config = commonwayStreet(where, lanes)
  const general = lanes === 'one' ? 'one 10 ft general lane' : 'two 10 ft general lanes, the most allowed,'
  const edge = lanes === 'one' && where === 'center'
    ? ' Beside the car lane, a 4 ft low, sloped edge lets fire trucks pass with 14 ft clear, if the fire department agrees.'
    : ''
  const layout = where === 'center'
    ? `From each property line in: an 8 ft sidewalk, a 7 ft raised bike lane, a 6 ft planted strip, ${general}${lanes === 'one' ? ' the 4 ft edge,' : ''} a 10 ft median and a 12 ft bus lane. At a station the median becomes a platform on the bus's right, one for each direction, just past the crosswalk, so any bus can stop.${edge}`
    : where === 'shared'
      ? `From each property line in: an 8 ft sidewalk, a 7 ft raised bike lane, a 6 ft planted strip, ${general} a 2 ft low separator and a 12 ft bus lane. A 14 ft median between the bus lanes becomes one shared platform. Buses need doors on the left, so other routes can't use it.`
      : `From each property line in: an 8 ft sidewalk, a 7 ft raised bike lane, a 6 ft planted strip, a 12 ft bus lane and ${general} with a 10 ft median in the middle. At a stop, a 10 ft boarding island takes the planted strip, the bike lane narrows to 5 ft and the median to 8 ft. Side lanes suit only parks, waterfronts, rail lines or a first step.`
  const description = `${layout} Speed is 35 mph, in an Urban place. A crosswalk with a signal serves the stations, transit goes first and the walk phase stays. No parking or driveways. Right of way: ${total(config)} ft.`
  return { id: 'commonway', description, cite: lanes === 'one' && where === 'center' ? [32] : undefined, config, when: { transit: where, lanes } }
}

// Amsterdam's Amstelveenseweg between stops, plus Utrecht's standard platform.
const metres = (m: number) => Math.round((m / 0.3048) * 10) / 10
const bikePath = (s: Side): Segment => ({ id: `bk-${s}`, type: 'protected-bike-lane', width: metres(2.5), direction: dir(s), variant: 'cycle-track', surface: 'red', label: 'Bike path' })
const amsterdamSide = (s: Side, walk: number): Segment[] => mirror(s, [
  sidewalk(s, metres(walk)),
  bikePath(s),
  { id: `fs-${s}`, type: 'buffer', width: metres(0.85), level: 'sidewalk', surface: 'pavers', label: 'Paved strip with trees', shortLabel: 'Trees', items: [{ type: 'tree', spacing: 30 }] },
  { id: `pk-${s}`, type: 'parking', width: metres(2.4) },
  lane(`ln-${s}`, s, metres(3.3)),
  platform(`pf-${s}`, 'Stop platform', s === 'l' ? 240 : 480),
  { ...busLane(s, metres(3.5)), label: 'Tram and bus lane', shortLabel: 'Tram, bus' },
])
const dutch: StreetConfig = {
  kind: 'street',
  frontage: buildings,
  length: 600,
  segments: [...amsterdamSide('l', 5.8), median('md', metres(16.47), 'Green median'), ...amsterdamSide('r', 4.1)],
  overrides: [
    stop('st-l', 145, 342, { 'pf-l': metres(3), md: metres(16.47 - 3) }, 'Stop'),
    stop('st-r', 378, 575, { 'pf-r': metres(3), md: metres(16.47 - 3) }, 'Stop'),
  ],
  features: [crossing(360)],
  sections: [
    { id: 'midblock', label: 'Between stops', at: 20 },
    { id: 'station', label: 'At a stop', at: 480 },
    { id: 'crossing', label: 'At the crosswalk', at: 360 },
  ],
}

const data: ViewerData = {
  id: 'ART-ATR-04',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'transit',
      label: 'Where the bus lanes go',
      default: 'center',
      options: [
        { id: 'center', label: 'Center, side platforms', advice: 'preferred' },
        { id: 'shared', label: 'Center, shared platform' },
        { id: 'side', label: 'Side lanes', advice: 'discouraged', note: 'The Commonway System discourages side lanes except along a park, waterfront or rail line with few driveways, or as a first step before a center rebuild.' },
      ],
      why: { href: '#center-or-side', label: 'Center or side' },
    },
    {
      id: 'lanes',
      label: 'General lanes each way',
      default: 'one',
      options: [
        { id: 'one', label: 'One', advice: 'preferred' },
        { id: 'two', label: 'Two, the most', advice: 'discouraged', note: 'The Commonway System discourages two general lanes each way. One each way handles up to about 20,000 vehicles a day.' },
      ],
      why: { href: '#design-notes', label: 'Design notes' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `Utah Transit Authority's center bus lane drawing, a transit agency's standard, with Florida DOT widths where Utah gives none. From each property line in: a 6 ft sidewalk, a 6 ft planted strip, a 7 ft painted and buffered bike lane, two 10 ft general lanes, a 2 ft painted buffer and a 12 ft bus lane. At a station, a 14 ft center platform, 12 in high, sits between the bus lanes, so buses need doors on the left. Utah shows a walkway from the platform end; its signal isn't stated. Right of way: ${total(baseline)} ft, ${total(baseline) + 14} ft at a station.`,
      cite: [23, 24, 25, 26],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `Los Angeles Metro's center-running layout with NACTO's widths. NACTO's own drawing gives only roadway and right of way. From each property line in: a 9 ft sidewalk, a 6 ft planted strip, a 7 ft raised bike lane, a 2 ft buffer, two 10 ft general lanes, a 2 ft separator and an 11 ft bus lane. Metro's parking is left out. At a station, a 12 by 150 ft platform replaces the separator, on the bus's right and past the signal crosswalk. NACTO caps urban arterials at 35 mph. Right of way: ${total(nacto)} ft, ${total(nacto) + 10} ft beside a platform.`,
      cite: [9, 12, 27, 28, 29],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Raleigh's Busway 2-Lane. From each property line in: a 1 ft maintenance strip, a 6 ft sidewalk, a 6 ft planted strip with trees about 40 ft apart, a 5 ft raised bike lane, a 3.5 ft paved buffer, a 2.5 ft curb and gutter, one 11 ft general lane, a 16 ft planted median and a 12 ft bus lane. Raleigh draws no station or speed; the crosswalk drawn is typical. Right of way: ${total(raleigh)} ft.`,
      cite: [30],
      config: raleigh,
    },
    ...WHERE.flatMap(w => LANES.map(l => commonway(w, l))),
    {
      id: 'dutch',
      description: `Amsterdam's Amstelveenseweg between stops, one city's final design, at its printed widths. From one side: a 19 ft (5.80 m) sidewalk, 8.2 ft (2.50 m) bike path, 2.8 ft paved strip with trees, 7.9 ft parking, 10.8 ft car lane, 11.5 ft (3.50 m) tram and bus lane, a 54 ft (16.47 m) green median, the same lanes, parking, strip and bike path, and a 13.5 ft (4.10 m) sidewalk. The stops are not Amsterdam's: Utrecht's standard 9.8 ft (3.00 m) by 197 ft platform is added beside each transit lane. The crosswalk is typical. Right of way: ${total(dutch)} ft (${(total(dutch) * 0.3048).toFixed(2)} m).`,
      cite: [10, 31],
      config: dutch,
    },
  ],
}

export default data
