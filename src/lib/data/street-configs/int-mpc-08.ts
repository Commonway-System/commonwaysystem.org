import type { Segment, SegmentItem, ShapeOverride, StreetConfig, ViewerData } from '$lib/viewer/types'

// Midblock Crossing, INT-MPC-08. Citation numbers are the page's References.
// One two-lane street, no junction, the crossing at 120 ft. The strip widths
// are the Default (Standard Collector) drawing's (col-def-01.ts: one-way bike
// lanes, no parking); that page sources them.
//
// Sourced or decided: the federal 6 ft minimum crosswalk and high-visibility
// bars [1]; NACTO's island, stop lines 20 to 50 ft back [3], with a 6 ft
// island; a county's ladder bars [5]; Leudal's 13 ft (4 m) zebra and 16 ft
// (5 m) no-stopping distance [7]; PROWAG's 2 ft warning surfaces [12]; a
// light at least 10 ft ahead of the crosswalk each way, about 20 lux [13].
// Commonway: raised crossing, 10 ft ladder bars, 30 ft clear of parking
// (docs/decisions.md). Worked out: NACTO's island fits by taking both 2 ft
// buffers and 1 ft from each bike lane.
// TYPICAL (not sourced): the 10 ft US crosswalk width on the baseline, NACTO
// and Complete Streets rungs, the island's 20 ft length and tapers, the raised
// table's 6 ft ramps (the renderer's) and height, sign and tree spacing, the
// flexible posts, and the Dutch median cut flush.
//
// The drawing can't show NACTO's stop lines or yield teeth across bike lanes.

const AT = 120

// One light 10 ft ahead of the crosswalk on the side drivers come from, and a
// warning sign at it. The right side travels up the drawing (from 0), the left
// side down it.
const ahead = (side: 'l' | 'r', half = 5): SegmentItem[] => [
  { type: 'street-light', start: side === 'r' ? AT - half - 10 : AT + half + 10 },
  { type: 'sign', start: side === 'r' ? AT - half - 2 : AT + half + 2 },
]
const sidewalk = (s: 'l' | 'r', width: number, items?: SegmentItem[]): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width, ...(items ? { items } : {}) })
const planting = (s: 'l' | 'r'): Segment => ({ id: `fs-${s}`, type: 'furnishing', width: 4, items: [{ type: 'tree', spacing: 30 }] })
const lane = (s: 'l' | 'r', width: number): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width, direction: s === 'l' ? 'inbound' : 'outbound' })
const bike = (s: 'l' | 'r', extra: Partial<Segment> = {}): Segment => ({ id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: s === 'l' ? 'inbound' : 'outbound', ...extra })
const buffer = (s: 'l' | 'r'): Segment => ({ id: `buf-${s}`, type: 'buffer', width: 2, items: [{ type: 'bollard', spacing: 10, start: 5 }] })
// Zero wide along the street; an override opens it at the crossing.
const island = (label: string): Segment => ({ id: 'isle', type: 'buffer', width: 0, level: 'sidewalk', surface: 'pavers', label })

const sections = [
  { id: 'crossing', label: 'At the crossing', at: AT },
  { id: 'midblock', label: 'Midblock', at: 60 },
]

function street(segments: Segment[], raised = false, length = 10, warnings = true, overrides?: ShapeOverride[]): StreetConfig {
  return {
    kind: 'street',
    frontage: { left: 'lawn', right: 'lawn' },
    segments,
    sections,
    length: 220,
    features: [{ id: 'xw', type: raised ? 'raised-crosswalk' : 'crosswalk', at: AT, length, detectableWarnings: warnings, ...(raised ? { label: 'Raised crossing' } : {}) }],
    ...(overrides ? { overrides } : {}),
  }
}

const baseline = street([sidewalk('l', 4, ahead('l')), lane('l', 12), lane('r', 12), sidewalk('r', 4, ahead('r'))])

const nacto = street(
  [sidewalk('l', 6, ahead('l')), bike('l', { variant: 'flex-post' }), buffer('l'), lane('l', 10), island('Refuge island'), lane('r', 10), buffer('r'), bike('r', { variant: 'flex-post' }), sidewalk('r', 6, ahead('r'))],
  false, 10, true,
  [{ id: 'ri', type: 'median-start', from: AT - 10, to: AT + 10, taper: 8, widths: { 'isle': 6, 'buf-l': 0, 'buf-r': 0, 'bk-l': 6, 'bk-r': 6 }, label: 'Refuge island' }],
)

const county = street([sidewalk('l', 6, ahead('l')), planting('l'), bike('l', { variant: 'flex-post' }), buffer('l'), lane('l', 10), lane('r', 10), buffer('r'), bike('r', { variant: 'flex-post' }), planting('r'), sidewalk('r', 6, ahead('r'))])

const commonway = street([
  sidewalk('l', 6, ahead('l')),
  bike('l', { level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane', elementId: 'ELM-PBL-37' }),
  planting('l'),
  lane('l', 10),
  lane('r', 10),
  planting('r'),
  bike('r', { level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane', elementId: 'ELM-PBL-37' }),
  sidewalk('r', 6, ahead('r')),
], true)

// The median stays a median along the street and is paved flush across the zebra.
const dutch = street(
  [
    sidewalk('l', 6, ahead('l', 6.5)),
    bike('l', { variant: 'cycle-track', surface: 'red', label: 'Cycle track' }),
    planting('l'),
    lane('l', 10),
    island('Refuge'),
    { id: 'md', type: 'median', width: 6 },
    lane('r', 10),
    planting('r'),
    bike('r', { variant: 'cycle-track', surface: 'red', label: 'Cycle track' }),
    sidewalk('r', 6, ahead('r', 6.5)),
  ],
  true, 13, false,
  [{ id: 'cut', type: 'wide-bay', from: AT - 6.5, to: AT + 6.5, taper: 0.5, widths: { isle: 6, md: 0 } }],
)

const rightOfWay = (c: StreetConfig) => `Right of way: ${c.segments.reduce((t, s) => t + s.width, 0)} ft.`

const data: ViewerData = {
  id: 'INT-MPC-08',
  views: [
    { id: 'plan', label: 'Top down', kind: 'plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A painted crosswalk in the middle of a block on a two-lane street, about 30 mph, with no signal or stop sign. Drivers yield to people crossing. A person walks off a curb ramp, crosses two 12 ft lanes in one go and walks up the other ramp. No bike lanes. High-visibility bars, drawn 10 ft wide (a typical width; the federal minimum is 6 ft), with a warning sign at the crossing and a light at least 10 ft ahead of it on each approach, about 20 lux on the person. Warning strips of raised domes, 2 ft deep, mark both curbs. Sidewalks are 4 ft. ${rightOfWay(baseline)}`,
      cite: [1, 12, 13],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `A marked midblock crosswalk with a 6 ft refuge island, on a two-lane street with protected bike lanes. Drivers yield. A person crosses one bike lane and one 10 ft lane, waits on the island if they need to, then crosses the other side. People biking ride through, narrowed to 6 ft beside the island, and yield to people on the crosswalk. NACTO also sets stop lines 20 to 50 ft before the crossing (not drawn). The island takes the two 2 ft buffers and 1 ft of each bike lane, so the street gets no wider. Sidewalks are 6 ft. The crosswalk width and island length are typical. ${rightOfWay(nacto)}`,
      cite: [3, 12],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A county guide, not Complete Streets coalition policy: Montgomery County, Maryland. A ladder crosswalk midblock, with no signal or stop sign, so drivers yield. A person crosses a bike lane, a 2 ft buffer, two 10 ft travel lanes, a buffer and the other bike lane, with no island. People biking ride through and yield to people crossing. Each side has a 6 ft sidewalk, a 4 ft planting strip that is paved where the crosswalk passes, and a 7 ft protected bike lane. The crosswalk is drawn 10 ft wide, a typical width. ${rightOfWay(county)}`,
      cite: [5, 12],
      config: county,
    },
    {
      id: 'commonway',
      description: `A raised crosswalk: the whole crossing stays at sidewalk height, and cars ramp up and over it, for streets of 30 mph or less with two or three lanes and under 9,000 vehicles a day. Drivers yield. A person walks straight across a raised bike lane, a planting strip, two 10 ft lanes, the other strip and bike lane, with no step down. People biking ride through at their own height and yield to people on the crosswalk. Ladder bars 10 ft wide, warning strips at least 2 ft deep (3 ft is suggested here, drawn at 2), a light 10 ft ahead each way, and no parking within 30 ft. Sidewalks 6 ft, bike lanes 7 ft. ${rightOfWay(commonway)}`,
      cite: [2, 12, 13],
      config: commonway,
    },
    {
      id: 'dutch',
      description: `A zebra crossing on a raised table, on a distributor road in a built-up area (up to 50 km/h, about 31 mph). National rules allow a zebra there. Drivers yield. A person crosses a red cycle track, a planted verge and one 10 ft lane, waits in the 6 ft median if they need to, then crosses the other side. People biking ride through under the zebra and give way to people on it. The zebra is 13 ft (4 m) wide. Stopping is banned within 16 ft (5 m) of it. Lane, median and track widths, ramp length and table height are typical. Sidewalks are 6 ft. ${rightOfWay(dutch)}`,
      cite: [7, 8],
      config: dutch,
    },
  ],
}

export default data
